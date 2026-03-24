import json
import requests
from django.http  import JsonResponse
from django.views import View
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.db.models import Count, Q
from django.shortcuts import render
from .models import StepEvent

STEP_NAMES = {0: 'Welcome', 1: 'Live Demo', 2: 'Sign In', 3: 'Personalization', 4: 'Referral'}

def _cors(resp):
    resp['Access-Control-Allow-Origin']  = '*'
    resp['Access-Control-Allow-Headers'] = 'Content-Type'
    return resp

# ── POST /api/track/ ────────────────────────────────────────────
@method_decorator(csrf_exempt, name='dispatch')
class TrackView(View):
    def post(self, request):
        try:
            data = json.loads(request.body)
            StepEvent.objects.create(
                session_id = data['session_id'],
                step       = int(data['step']),
                event_type = data['event_type'],
                metadata   = data.get('metadata', {}),
            )
            return JsonResponse({'ok': True})
        except Exception as e:
            return JsonResponse({'ok': False, 'error': str(e)}, status=400)

    # Allow CORS preflight
    def options(self, request, *args, **kwargs):
        resp = JsonResponse({})
        resp['Access-Control-Allow-Origin']  = '*'
        resp['Access-Control-Allow-Headers'] = 'Content-Type'
        resp['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
        return resp

    def dispatch(self, request, *args, **kwargs):
        resp = super().dispatch(request, *args, **kwargs)
        resp['Access-Control-Allow-Origin'] = '*'
        return resp

# ── POST /api/auth/google/ ──────────────────────────────────────
@method_decorator(csrf_exempt, name='dispatch')
class GoogleAuthView(View):
    def post(self, request):
        try:
            data = json.loads(request.body)
            access_token = data.get('access_token')
            
            if not access_token:
                return JsonResponse({'ok': False, 'error': 'No token provided'}, status=400)

            # Verify token with Google
            google_res = requests.get(
                'https://www.googleapis.com/oauth2/v3/userinfo',
                params={'access_token': access_token}
            )
            
            if google_res.status_code != 200:
                return JsonResponse({'ok': False, 'error': 'Invalid token'}, status=401)
            
            user_info = google_res.json()
            
            # Here you would typically find or create a user in your DB
            # For this demo, we'll just return the user info
            return JsonResponse({
                'ok': True,
                'user': {
                    'email': user_info.get('email'),
                    'name':  user_info.get('name'),
                    'picture': user_info.get('picture'),
                }
            })
            
        except Exception as e:
            return JsonResponse({'ok': False, 'error': str(e)}, status=500)

    # Allow CORS preflight
    def options(self, request, *args, **kwargs):
        resp = JsonResponse({})
        resp['Access-Control-Allow-Origin']  = '*'
        resp['Access-Control-Allow-Headers'] = 'Content-Type'
        resp['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
        return resp

    def dispatch(self, request, *args, **kwargs):
        resp = super().dispatch(request, *args, **kwargs)
        resp['Access-Control-Allow-Origin'] = '*'
        return resp

# ── GET /api/stats/ — funnel stats JSON ─────────────────────────
def stats_api(request):
    steps = [0, 1, 2, 3, 4]
    data  = []
    for s in steps:
        enters    = StepEvent.objects.filter(step=s, event_type='enter').count()
        completes = StepEvent.objects.filter(step=s, event_type='complete').count()
        drops     = StepEvent.objects.filter(step=s, event_type='drop').count()
        skips     = StepEvent.objects.filter(step=s, event_type='skip').count()
        total_sessions = (
            StepEvent.objects.filter(step=s)
            .values('session_id').distinct().count()
        )
        data.append({
            'step':            s,
            'name':            STEP_NAMES[s],
            'enters':          enters,
            'completes':       completes,
            'drops':           drops,
            'skips':           skips,
            'total_sessions':  total_sessions,
            'completion_rate': round(completes / enters * 100, 1) if enters else 0,
            'drop_rate':       round(drops / enters * 100, 1) if enters else 0,
        })
    return _cors(JsonResponse({'steps': data, 'total_events': StepEvent.objects.count()}))


# ── GET /api/events/ — last 50 raw events for live log ─────────
def events_api(request):
    qs = StepEvent.objects.order_by('-timestamp')[:50]
    events = [{
        'id':         e.id,
        'session_id': e.session_id,
        'step':       e.step,
        'event_type': e.event_type,
        'timestamp':  e.timestamp.isoformat(),
        'metadata':   e.metadata,
    } for e in qs]
    return _cors(JsonResponse({'events': events}))

# ── GET / — Dashboard HTML ──────────────────────────────────────
def dashboard(request):
    return render(request, 'tracking/dashboard.html')
