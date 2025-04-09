from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from users.models import CustomUser

class Genre(models.Model):
    name = models.CharField(max_length=50, unique=True)
    description = models.TextField(blank=True)
    
    def __str__(self):
        return self.name

class AnimeType(models.Model):
    name = models.CharField(max_length=50, unique=True)  
    description = models.TextField(blank=True)
    
    def __str__(self):
        return self.name

class Season(models.Model):
    name = models.CharField(max_length=50)  
    year = models.IntegerField()
    is_current = models.BooleanField(default=False)
    
    class Meta:
        unique_together = ('name', 'year')
    
    def __str__(self):
        return f"{self.name} {self.year}"

class Studio(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    logo_url = models.URLField(blank=True)
    
    def __str__(self):
        return self.name

class Anime(models.Model):
    STATUS_CHOICES = [
        ('AIRING', 'Currently Airing'),
        ('FINISHED', 'Finished Airing'),
        ('UPCOMING', 'Not Yet Aired'),
    ]

    title = models.CharField(max_length=200)
    japanese_titles = models.CharField(max_length=200)   
    description = models.TextField()
    cover_image = models.ImageField(upload_to='anime/covers/hd/', null=True, blank=True, help_text="High-resolution cover image (minimum 1000x1400 pixels)")
    cover_image_thumbnail = models.ImageField(upload_to='anime/covers/thumbnails/', null=True, blank=True, help_text="Thumbnail version of cover image")
    banner_image = models.URLField(blank=True)
    mal_id = models.IntegerField(null=True, blank=True, help_text="MyAnimeList ID for syncing data")
    cover_image_mal = models.URLField(blank=True, help_text="High-quality cover image URL from MyAnimeList")
    type = models.ForeignKey(AnimeType, on_delete=models.PROTECT)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES)
    genres = models.ManyToManyField(Genre)
    studios = models.ManyToManyField(Studio)
    season = models.ForeignKey(Season, on_delete=models.SET_NULL, null=True, blank=True)
    year = models.IntegerField()
    episodes_count = models.IntegerField(default=0)
    duration = models.IntegerField(help_text="Episode duration in minutes")
    rating = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(10)],
        default=0
    )
    popularity_rank = models.IntegerField(null=True, blank=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.title

    class Meta:
        ordering = ['-created_at']

class Episode(models.Model):
    anime = models.ForeignKey(Anime, related_name='episodes', on_delete=models.CASCADE)
    number = models.IntegerField()
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    thumbnail = models.URLField(blank=True)
    duration = models.IntegerField(help_text="Duration in minutes")
    air_date = models.DateField()
    video_url = models.URLField()
    
    class Meta:
        unique_together = ('anime', 'number')
        ordering = ['number']
    
    def __str__(self):
        return f"{self.anime.title} - Episode {self.number}"

class UserAnimeProgress(models.Model):
    WATCH_STATUS = [
        ('WATCHING', 'Currently Watching'),
        ('COMPLETED', 'Completed'),
        ('ON_HOLD', 'On Hold'),
        ('DROPPED', 'Dropped'),
        ('PLAN_TO_WATCH', 'Plan to Watch'),
    ]

    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    anime = models.ForeignKey(Anime, on_delete=models.CASCADE)
    episodes_watched = models.IntegerField(default=0)
    status = models.CharField(max_length=20, choices=WATCH_STATUS)
    rating = models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(10)],
        null=True,
        blank=True
    )
    is_favorite = models.BooleanField(default=False)
    last_watched = models.DateTimeField(auto_now=True)
    
    class Meta:
        unique_together = ('user', 'anime')

class WatchHistory(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    episode = models.ForeignKey(Episode, on_delete=models.CASCADE)
    watched_at = models.DateTimeField(auto_now_add=True)
    progress = models.FloatField(
        default=0,
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        help_text="Percentage of episode watched"
    )
    completed = models.BooleanField(default=False)
    
    class Meta:
        unique_together = ('user', 'episode')
        ordering = ['-watched_at']

class Recommendation(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    anime = models.ForeignKey(Anime, on_delete=models.CASCADE)
    score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        help_text="Recommendation score (0-100)"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ('user', 'anime')
        ordering = ['-score']
