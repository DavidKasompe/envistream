from django.http import JsonResponse
from ratelimit.exceptions import Ratelimited
from ratelimit.decorators import ratelimit

def rate_limit_middleware(get_response):
    def middleware(request):
        
        if request.path.startswith('/api/auth/'):
            
            @ratelimit(key='ip', rate='5/m', method=['POST'])
            def check_rate_limit(request):
                return get_response(request)
            
            try:
                return check_rate_limit(request)
            except Ratelimited:
                return JsonResponse({
                    'error': 'Too many requests. Please try again later.'
                }, status=429)
        
        return get_response(request)
    
    return middleware
