from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from users.models import CustomUser

class MangaGenre(models.Model):
    name = models.CharField(max_length=50, unique=True)
    description = models.TextField(blank=True)
    
    def __str__(self):
        return self.name

class MangaType(models.Model):
    name = models.CharField(max_length=50, unique=True)  
    description = models.TextField(blank=True)
    
    def __str__(self):
        return self.name

class MangaStatus(models.Model):
    name = models.CharField(max_length=50, unique=True)  
    description = models.TextField(blank=True)
    
    def __str__(self):
        return self.name

class Publisher(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    logo_url = models.URLField(blank=True)
    
    def __str__(self):
        return self.name

class Manga(models.Model):
    STATUS_CHOICES = [
        ('ONGOING', 'Currently Ongoing'),
        ('COMPLETED', 'Completed'),
        ('HIATUS', 'On Hiatus'),
    ]

    title = models.CharField(max_length=200)
    alternative_titles = models.JSONField(default=dict)  
    description = models.TextField()
    cover_image = models.ImageField(upload_to='manga/covers/hd/', null=True, blank=True, help_text="High-resolution cover image (minimum 1000x1400 pixels)")
    cover_image_thumbnail = models.ImageField(upload_to='manga/covers/thumbnails/', null=True, blank=True, help_text="Thumbnail version of cover image")
    banner_image = models.URLField(blank=True)
    mal_id = models.IntegerField(null=True, blank=True, help_text="MyAnimeList ID for syncing data")
    cover_image_mal = models.URLField(blank=True, help_text="High-quality cover image URL from MyAnimeList")
    type = models.ForeignKey(MangaType, on_delete=models.PROTECT)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES)
    genres = models.ManyToManyField(MangaGenre)
    publisher = models.ForeignKey(Publisher, on_delete=models.SET_NULL, null=True, blank=True)
    year = models.IntegerField()
    chapters_count = models.IntegerField(default=0)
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

class Chapter(models.Model):
    manga = models.ForeignKey(Manga, related_name='chapters', on_delete=models.CASCADE)
    number = models.FloatField()  
    title = models.CharField(max_length=200)
    pages_count = models.IntegerField()
    release_date = models.DateField()
    
    class Meta:
        unique_together = ('manga', 'number')
        ordering = ['number']
    
    def __str__(self):
        return f"{self.manga.title} - Chapter {self.number}"

class Page(models.Model):
    chapter = models.ForeignKey(Chapter, related_name='pages', on_delete=models.CASCADE)
    number = models.IntegerField()
    image_url = models.URLField()
    
    class Meta:
        unique_together = ('chapter', 'number')
        ordering = ['number']
    
    def __str__(self):
        return f"{self.chapter.manga.title} - Chapter {self.chapter.number} - Page {self.number}"

class UserMangaProgress(models.Model):
    READ_STATUS = [
        ('READING', 'Currently Reading'),
        ('COMPLETED', 'Completed'),
        ('ON_HOLD', 'On Hold'),
        ('DROPPED', 'Dropped'),
        ('PLAN_TO_READ', 'Plan to Read'),
    ]

    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    manga = models.ForeignKey(Manga, on_delete=models.CASCADE)
    chapters_read = models.IntegerField(default=0)
    status = models.CharField(max_length=15, choices=READ_STATUS)
    rating = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(10)],
        null=True,
        blank=True
    )
    is_favorite = models.BooleanField(default=False)
    last_read = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('user', 'manga')

    def __str__(self):
        return f"{self.user.username} - {self.manga.title}"