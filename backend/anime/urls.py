from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'anime', views.AnimeViewSet, basename='anime')
router.register(r'episodes', views.EpisodeViewSet, basename='episode')
router.register(r'genres', views.GenreViewSet, basename='genre')
router.register(r'types', views.AnimeTypeViewSet, basename='type')
router.register(r'seasons', views.SeasonViewSet, basename='season')
router.register(r'studios', views.StudioViewSet, basename='studio')

urlpatterns = [
    path('', include(router.urls)),
    path('search/', views.search_anime, name='search-anime'),
    path('featured/', views.get_featured_anime, name='featured-anime'),
    path('genre/<str:genre>/', views.get_anime_by_genre, name='anime-by-genre'),
]
