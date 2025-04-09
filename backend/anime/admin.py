from django.contrib import admin
from .models import Anime, Genre, Episode, UserAnimeProgress, WatchHistory

# Register your models here.
admin.site.register(Anime)
admin.site.register(Genre)
admin.site.register(Episode)
admin.site.register(UserAnimeProgress)
admin.site.register(WatchHistory)