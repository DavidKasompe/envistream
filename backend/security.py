from django.conf import settings
from django.core.cache import cache
from django.http import HttpResponseForbidden
from django.core.exceptions import PermissionDenied
import time
import re

class RateLimitMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
        self.rate_limit = 100  
        self.rate_limit_window = 60 
    def __call__(self, request):
        
        ip = request.META.get('REMOTE_ADDR')
        
        
        if request.path.startswith('/admin/') or request.path.startswith('/static/'):
            return self.get_response(request)
        
        
        key = f'rate_limit_{ip}'
        current = cache.get(key)
        
        if current is None:
            cache.set(key, 1, self.rate_limit_window)
        elif current >= self.rate_limit:
            return HttpResponseForbidden('Rate limit exceeded')
        else:
            cache.incr(key)
        
        return self.get_response(request)

class SecurityHeadersMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        
        
        response['X-Content-Type-Options'] = 'nosniff'
        response['X-Frame-Options'] = 'DENY'
        response['X-XSS-Protection'] = '1; mode=block'
        response['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains'
        response['Content-Security-Policy'] = "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;"
        
        return response

class SQLInjectionProtectionMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
        self.sql_patterns = [
            r'(\b(select|insert|update|delete|drop|union|alter)\b)',
            r'(\b(or|and)\s*=\s*\d+)',
            r'(\b(or|and)\s*=\s*[\'"])',
            r'(\b(or|and)\s*=\s*[\'"])',
            r'(\b(or|and)\s*=\s*[\'"])',
            r'(\b(or|and)\s*=\s*[\'"])',
            r'(\b(or|and)\s*=\s*[\'"])',
            r'(\b(or|and)\s*=\s*[\'"])',
            r'(\b(or|and)\s*=\s*[\'"])',
            r'(\b(or|and)\s*=\s*[\'"])',
        ]

    def __call__(self, request):
        
        for param in request.GET.values():
            if self._contains_sql_injection(param):
                raise PermissionDenied('Potential SQL injection detected')

        
        for param in request.POST.values():
            if self._contains_sql_injection(param):
                raise PermissionDenied('Potential SQL injection detected')

        return self.get_response(request)

    def _contains_sql_injection(self, value):
        if not isinstance(value, str):
            return False
        return any(re.search(pattern, value.lower()) for pattern in self.sql_patterns) 