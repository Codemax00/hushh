from django.contrib import admin
from .models import StepEvent

@admin.register(StepEvent)
class StepEventAdmin(admin.ModelAdmin):
    list_display  = ['id', 'session_id', 'step', 'event_type', 'timestamp']
    list_filter   = ['step', 'event_type']
    search_fields = ['session_id']
