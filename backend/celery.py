import os
from celery import Celery
from django.conf import settings


os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'envistream.settings')


app = Celery('envistream')


app.config_from_object('django.conf:settings', namespace='CELERY')


app.autodiscover_tasks(lambda: settings.INSTALLED_APPS)


app.conf.beat_schedule = {
    'update-anime-data': {
        'task': 'anime.tasks.update_anime_data',
        'schedule': 3600.0,  
    },
    'cleanup-expired-sessions': {
        'task': 'users.tasks.cleanup_expired_sessions',
        'schedule': 86400.0,  
    },
    'generate-recommendations': {
        'task': 'anime.tasks.generate_recommendations',
        'schedule': 86400.0,  
    },
}

@app.task(bind=True)
def debug_task(self):
    print(f'Request: {self.request!r}') 