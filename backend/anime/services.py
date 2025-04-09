import requests
from django.conf import settings
from .models import Anime
from manga.models import Manga
from PIL import Image
from io import BytesIO
import os

class MALImageService:
    BASE_URL = 'https://api.myanimelist.net/v2'
    
    def __init__(self):
        
        self.client_id = os.getenv('MAL_CLIENT_ID')
        self.headers = {
            'X-MAL-CLIENT-ID': self.client_id
        }
    
    def fetch_anime_data(self, mal_id):
        """Fetch anime data from MyAnimeList API"""
        url = f'{self.BASE_URL}/anime/{mal_id}?fields=main_picture'
        response = requests.get(url, headers=self.headers)
        if response.status_code == 200:
            return response.json()
        return None
    
    def fetch_manga_data(self, mal_id):
        """Fetch manga data from MyAnimeList API"""
        url = f'{self.BASE_URL}/manga/{mal_id}?fields=main_picture'
        response = requests.get(url, headers=self.headers)
        if response.status_code == 200:
            return response.json()
        return None
    
    def download_and_process_image(self, image_url):
        """Download image and create thumbnail"""
        response = requests.get(image_url)
        if response.status_code == 200:
            
            img = Image.open(BytesIO(response.content))
            
            
            thumbnail_size = (300, 420) 
            img.thumbnail(thumbnail_size, Image.Resampling.LANCZOS)
            
            
            original_io = BytesIO()
            thumbnail_io = BytesIO()
            
            img.save(original_io, format='JPEG', quality=95)
            img.save(thumbnail_io, format='JPEG', quality=85)
            
            return original_io.getvalue(), thumbnail_io.getvalue()
        return None, None
    
    def update_anime_cover(self, anime):
        """Update anime cover images from MyAnimeList"""
        if not anime.mal_id:
            return False
            
        data = self.fetch_anime_data(anime.mal_id)
        if data and 'main_picture' in data:
            image_url = data['main_picture'].get('large')
            if image_url:
                original, thumbnail = self.download_and_process_image(image_url)
                if original and thumbnail:
                    # Save the images
                    anime.cover_image_mal = image_url
                    anime.cover_image.save(
                        f'{anime.mal_id}_cover.jpg',
                        BytesIO(original),
                        save=False
                    )
                    anime.cover_image_thumbnail.save(
                        f'{anime.mal_id}_thumbnail.jpg',
                        BytesIO(thumbnail),
                        save=False
                    )
                    anime.save()
                    return True
        return False
    
    def update_manga_cover(self, manga):
        """Update manga cover images from MyAnimeList"""
        if not manga.mal_id:
            return False
            
        data = self.fetch_manga_data(manga.mal_id)
        if data and 'main_picture' in data:
            image_url = data['main_picture'].get('large')
            if image_url:
                original, thumbnail = self.download_and_process_image(image_url)
                if original and thumbnail:
                    
                    manga.cover_image_mal = image_url
                    manga.cover_image.save(
                        f'{manga.mal_id}_cover.jpg',
                        BytesIO(original),
                        save=False
                    )
                    manga.cover_image_thumbnail.save(
                        f'{manga.mal_id}_thumbnail.jpg',
                        BytesIO(thumbnail),
                        save=False
                    )
                    manga.save()
                    return True
        return False

class AnimeAPIService:
    @staticmethod
    def get_popular_anime(page=1):
        """Get popular anime list"""
        try:
            
            return {
                'data': [],
                'pagination': {
                    'has_next_page': False,
                    'current_page': page
                }
            }
        except Exception as e:
            return None
