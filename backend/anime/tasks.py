from celery import shared_task
from django.core.cache import cache
from django.db.models import Count
from .models import Anime, Episode, Genre
from .services import AnbuAnimeAPI
from datetime import datetime, timedelta

@shared_task
def update_anime_data():
    """Update anime data from external API"""
    try:
        
        recent_episodes = AnbuAnimeAPI.get_recent_episodes()
        
        
        cache.set('recent_episodes', recent_episodes, 3600)  
        
        return "Anime data updated successfully"
    except Exception as e:
        return f"Error updating anime data: {str(e)}"

@shared_task
def generate_recommendations():
    """Generate personalized anime recommendations"""
    try:
       
        popular_anime = Anime.objects.annotate(
            view_count=Count('views')
        ).order_by('-view_count')[:10]
        
        
        cache.set('popular_anime', list(popular_anime.values()), 86400)  
        
        return "Recommendations generated successfully"
    except Exception as e:
        return f"Error generating recommendations: {str(e)}"

@shared_task
def cleanup_old_episodes():
    """Clean up old episode data"""
    try:
        
        thirty_days_ago = datetime.now() - timedelta(days=30)
        Episode.objects.filter(created_at__lt=thirty_days_ago).delete()
        
        return "Old episodes cleaned up successfully"
    except Exception as e:
        return f"Error cleaning up old episodes: {str(e)}"

@shared_task
def update_genre_stats():
    """Update genre statistics"""
    try:
        
        genre_stats = Genre.objects.annotate(
            anime_count=Count('anime')
        ).order_by('-anime_count')
        
        
        cache.set('genre_stats', list(genre_stats.values()), 86400)  
        
        return "Genre statistics updated successfully"
    except Exception as e:
        return f"Error updating genre stats: {str(e)}" 