from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'manga', views.MangaViewSet)
router.register(r'chapters', views.ChapterViewSet)

urlpatterns = [
    path('', include(router.urls)),
]