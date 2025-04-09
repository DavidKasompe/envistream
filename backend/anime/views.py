from django.shortcuts import render, redirect
from .forms import CustomUserCreationForm
import logging
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.core.cache import cache
from .services import AnimeAPIService
from .models import Anime, Episode, UserAnimeProgress, Genre, AnimeType, Season, Studio
from .serializers import (
    AnimeSerializer, EpisodeSerializer, UserAnimeProgressSerializer,
    GenreSerializer, AnimeTypeSerializer, SeasonSerializer, StudioSerializer
)

logger = logging.getLogger(__name__)

def register(request):
    if request.method == 'POST':
        form = CustomUserCreationForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('login') 
        else:
            logger.error("Registration failed: %s", form.errors)  
    else:
        form = CustomUserCreationForm()
    return render(request, 'anime/register.html', {'form': form})

class GenreViewSet(viewsets.ModelViewSet):
    queryset = Genre.objects.all()
    serializer_class = GenreSerializer
    permission_classes = [AllowAny]

class AnimeTypeViewSet(viewsets.ModelViewSet):
    queryset = AnimeType.objects.all()
    serializer_class = AnimeTypeSerializer
    permission_classes = [AllowAny]

class SeasonViewSet(viewsets.ModelViewSet):
    queryset = Season.objects.all()
    serializer_class = SeasonSerializer
    permission_classes = [AllowAny]

class StudioViewSet(viewsets.ModelViewSet):
    queryset = Studio.objects.all()
    serializer_class = StudioSerializer
    permission_classes = [AllowAny]

class EpisodeViewSet(viewsets.ModelViewSet):
    queryset = Episode.objects.all()
    serializer_class = EpisodeSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Episode.objects.all()
        anime_id = self.request.query_params.get('anime', None)
        if anime_id:
            queryset = queryset.filter(anime_id=anime_id)
        return queryset

class AnimeViewSet(viewsets.ModelViewSet):
    queryset = Anime.objects.all()
    serializer_class = AnimeSerializer
    permission_classes = [AllowAny]

    def retrieve(self, request, *args, **kwargs):
        try:
            instance = self.get_object()
            serializer = self.get_serializer(instance)
            return Response(serializer.data)
        except Anime.DoesNotExist:
            return Response(
                {"error": "Anime not found", "detail": f"Anime with id {kwargs.get('pk')} does not exist"},
                status=status.HTTP_404_NOT_FOUND
            )

    def get_queryset(self):
        queryset = Anime.objects.all()
        genre = self.request.query_params.get('genre', None)
        if genre:
            queryset = queryset.filter(genres__name=genre)
        return queryset

    @action(detail=False, methods=['get'], permission_classes=[AllowAny])
    def featured(self, request):
        """Get featured anime list"""
        try:
            page = int(request.GET.get('page', 1))
            featured = AnimeAPIService.get_popular_anime(page=page)
            return Response(featured)
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    @action(detail=False, methods=['get'], permission_classes=[AllowAny])
    def recent(self, request):
        """Get recently released episodes"""
        try:
            page = int(request.GET.get('page', 1))
            episodes = AnimeAPIService.get_recent_episodes(page=page)
            return Response(episodes)
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    @action(detail=False, methods=['get'], permission_classes=[AllowAny])
    def search(self, request):
        """Search anime by keyword"""
        try:
            keyword = request.GET.get('keyword', '')
            page = int(request.GET.get('page', 1))
            results = AnimeAPIService.search_anime(keyword, page)
            return Response(results)
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    @action(detail=True, methods=['get'])
    def streams(self, request, pk=None):
        """Get streaming URLs for an episode"""
        streams = AnimeAPIService.get_episode_streams(pk)
        return Response(streams)

    @action(detail=False, methods=['get'])
    def movies(self, request):
        """Get anime movies list"""
        page = request.query_params.get('page', 1)
        movies = AnimeAPIService.get_anime_movies(page)
        return Response(movies)

    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def add_to_watchlist(self, request, pk=None):
        """Add anime to user's watchlist"""
        try:
            anime = Anime.objects.get(id=pk)
            progress, created = UserAnimeProgress.objects.get_or_create(
                user=request.user,
                anime=anime,
                defaults={'status': 'PLAN_TO_WATCH'}
            )
            serializer = UserAnimeProgressSerializer(progress)
            return Response(serializer.data)
        except Anime.DoesNotExist:
            return Response(
                {'error': 'Anime not found'}, 
                status=status.HTTP_404_NOT_FOUND
            )

    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def update_progress(self, request, pk=None):
        """Update user's watch progress for an anime"""
        try:
            anime = Anime.objects.get(id=pk)
            progress = UserAnimeProgress.objects.get(user=request.user, anime=anime)
            progress.episodes_watched = request.data.get('episodes_watched', progress.episodes_watched)
            progress.status = request.data.get('status', progress.status)
            progress.rating = request.data.get('rating', progress.rating)
            progress.save()
            serializer = UserAnimeProgressSerializer(progress)
            return Response(serializer.data)
        except (Anime.DoesNotExist, UserAnimeProgress.DoesNotExist):
            return Response(
                {'error': 'Anime or progress not found'}, 
                status=status.HTTP_404_NOT_FOUND
            )

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def watchlist(self, request):
        """Get user's watchlist"""
        progress = UserAnimeProgress.objects.filter(user=request.user)
        serializer = UserAnimeProgressSerializer(progress, many=True)
        return Response(serializer.data)

@action(detail=False, methods=['get'])
def search_anime(request):
    """Search anime by keyword"""
    keyword = request.query_params.get('keyword', '')
    page = request.query_params.get('page', 1)
    results = AnimeAPIService.search_anime(keyword, page)
    return Response(results)

@action(detail=False, methods=['get'])
def get_anime_by_genre(request):
    """Get anime list by genre"""
    genres = request.query_params.get('genres', '').split(',')
    page = request.query_params.get('page', 1)
    if not genres or genres[0] == '':
        return Response(
            {'error': 'Genres parameter is required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    anime_list = AnimeAPIService.get_anime_by_genre(genres, page)
    return Response(anime_list)

@action(detail=False, methods=['get'])
def get_featured_anime(request):
    """Get featured anime list"""
    try:
        page = int(request.GET.get('page', 1))
        featured = AnimeAPIService.get_popular_anime(page=page)
        return Response(featured)
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
