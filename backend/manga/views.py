from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.db.models import Q
from .models import Manga, Chapter, MangaGenre, MangaType, Publisher, UserMangaProgress
from .serializers import (
    MangaSerializer, ChapterSerializer, MangaGenreSerializer,
    MangaTypeSerializer, PublisherSerializer, UserMangaProgressSerializer
)

class MangaViewSet(viewsets.ModelViewSet):
    queryset = Manga.objects.all()
    serializer_class = MangaSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Manga.objects.all()
        genre = self.request.query_params.get('genre', None)
        if genre:
            queryset = queryset.filter(genres__name=genre)
        return queryset

    @action(detail=False, methods=['get'])
    def search(self, request):
        """Search manga by keyword"""
        keyword = request.query_params.get('keyword', '')
        if not keyword:
            return Response(
                {'error': 'Keyword parameter is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        mangas = Manga.objects.filter(
            Q(title__icontains=keyword) |
            Q(alternative_titles__icontains=keyword) |
            Q(description__icontains=keyword)
        )
        page = self.paginate_queryset(mangas)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        
        serializer = self.get_serializer(mangas, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def popular(self, request):
        """Get popular manga list"""
        mangas = Manga.objects.all().order_by('popularity_rank')[:20]
        serializer = self.get_serializer(mangas, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def best_rated(self, request):
        """Get best rated manga list"""
        mangas = Manga.objects.all().order_by('-rating')[:20]
        serializer = self.get_serializer(mangas, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def by_genre(self, request):
        """Get manga list by genre"""
        genre = request.query_params.get('genre', '')
        if not genre:
            return Response(
                {'error': 'Genre parameter is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        mangas = Manga.objects.filter(genres__name__iexact=genre)
        page = self.paginate_queryset(mangas)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        
        serializer = self.get_serializer(mangas, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def add_to_readlist(self, request, pk=None):
        """Add manga to user's reading list"""
        try:
            manga = Manga.objects.get(id=pk)
            progress, created = UserMangaProgress.objects.get_or_create(
                user=request.user,
                manga=manga,
                defaults={'status': 'PLAN_TO_READ'}
            )
            serializer = UserMangaProgressSerializer(progress)
            return Response(serializer.data)
        except Manga.DoesNotExist:
            return Response(
                {'error': 'Manga not found'},
                status=status.HTTP_404_NOT_FOUND
            )

    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def update_progress(self, request, pk=None):
        """Update user's reading progress for a manga"""
        try:
            manga = Manga.objects.get(id=pk)
            progress = UserMangaProgress.objects.get(user=request.user, manga=manga)
            progress.chapters_read = request.data.get('chapters_read', progress.chapters_read)
            progress.status = request.data.get('status', progress.status)
            progress.rating = request.data.get('rating', progress.rating)
            progress.save()
            serializer = UserMangaProgressSerializer(progress)
            return Response(serializer.data)
        except (Manga.DoesNotExist, UserMangaProgress.DoesNotExist):
            return Response(
                {'error': 'Manga or progress not found'},
                status=status.HTTP_404_NOT_FOUND
            )

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def readlist(self, request):
        """Get user's reading list"""
        progress = UserMangaProgress.objects.filter(user=request.user)
        serializer = UserMangaProgressSerializer(progress, many=True)
        return Response(serializer.data)

class ChapterViewSet(viewsets.ModelViewSet):
    queryset = Chapter.objects.all()
    serializer_class = ChapterSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Chapter.objects.all()
        manga_id = self.request.query_params.get('manga', None)
        if manga_id:
            queryset = queryset.filter(manga_id=manga_id)
        return queryset