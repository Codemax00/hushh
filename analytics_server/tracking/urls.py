from django.urls import path
from .views import TrackView, stats_api, events_api, dashboard, GoogleAuthView

urlpatterns = [
    path('',                  dashboard,  name='dashboard'),
    path('api/track/',        TrackView.as_view(), name='track'),
    path('api/stats/',        stats_api,  name='stats'),
    path('api/events/',       events_api, name='events'),
    path('api/auth/google/', GoogleAuthView.as_view(), name='google_auth'),
]
