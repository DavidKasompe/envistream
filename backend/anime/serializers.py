from rest_framework import serializers
from .models import Anime, Episode, UserAnimeProgress, Genre, AnimeType, Season, Studio
from users.models import CustomUser

class GenreSerializer(serializers.ModelSerializer):
    class Meta:
        model = Genre
        fields = ['id', 'name', 'description']

class AnimeTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnimeType
        fields = ['id', 'name', 'description']

class SeasonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Season
        fields = ['id', 'name', 'year', 'is_current']

class StudioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Studio
        fields = ['id', 'name', 'description', 'logo_url']

class AnimeSerializer(serializers.ModelSerializer):
    genres = GenreSerializer(many=True, read_only=True)
    studios = StudioSerializer(many=True, read_only=True)
    type = AnimeTypeSerializer(read_only=True)
    season = SeasonSerializer(read_only=True)
    
    class Meta:
        model = Anime
        fields = [
            'id', 'title', 'japanese_titles', 'description', 'cover_image',
            'banner_image', 'type', 'status', 'genres', 'studios', 'season',
            'year', 'episodes_count', 'duration', 'rating', 'popularity_rank',
            'is_featured', 'created_at', 'updated_at'
        ]

class EpisodeSerializer(serializers.ModelSerializer):
    anime_title = serializers.CharField(source='anime.title', read_only=True)
    
    class Meta:
        model = Episode
        fields = [
            'id', 'anime', 'anime_title', 'number', 'title', 'description',
            'thumbnail', 'duration', 'air_date', 'video_url'
        ]

class UserAnimeProgressSerializer(serializers.ModelSerializer):
    anime_title = serializers.CharField(source='anime.title', read_only=True)
    username = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = UserAnimeProgress
        fields = [
            'id', 'user', 'username', 'anime', 'anime_title',
            'episodes_watched', 'status', 'rating', 'is_favorite',
            'last_watched'
        ] 