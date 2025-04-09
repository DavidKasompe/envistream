from rest_framework import serializers
from .models import Manga, Chapter, Page, MangaGenre, MangaType, Publisher, UserMangaProgress

class MangaGenreSerializer(serializers.ModelSerializer):
    class Meta:
        model = MangaGenre
        fields = ['id', 'name', 'description']

class MangaTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = MangaType
        fields = ['id', 'name', 'description']

class PublisherSerializer(serializers.ModelSerializer):
    class Meta:
        model = Publisher
        fields = ['id', 'name', 'description', 'logo_url']

class PageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Page
        fields = ['id', 'number', 'image_url']

class ChapterSerializer(serializers.ModelSerializer):
    pages = PageSerializer(many=True, read_only=True)
    manga_title = serializers.CharField(source='manga.title', read_only=True)
    
    class Meta:
        model = Chapter
        fields = [
            'id', 'manga', 'manga_title', 'number', 'title',
            'pages_count', 'release_date', 'pages'
        ]

class MangaSerializer(serializers.ModelSerializer):
    genres = MangaGenreSerializer(many=True, read_only=True)
    publisher = PublisherSerializer(read_only=True)
    type = MangaTypeSerializer(read_only=True)
    
    class Meta:
        model = Manga
        fields = [
            'id', 'title', 'alternative_titles', 'description', 'cover_image',
            'banner_image', 'type', 'status', 'genres', 'publisher', 'year',
            'chapters_count', 'rating', 'popularity_rank', 'is_featured',
            'created_at', 'updated_at'
        ]

class UserMangaProgressSerializer(serializers.ModelSerializer):
    manga_title = serializers.CharField(source='manga.title', read_only=True)
    username = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = UserMangaProgress
        fields = [
            'id', 'user', 'username', 'manga', 'manga_title',
            'chapters_read', 'status', 'rating', 'is_favorite',
            'last_read'
        ]