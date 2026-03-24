from django.db import models

class StepEvent(models.Model):
    EVENT_TYPES = [
        ('enter',    'Enter'),
        ('complete', 'Complete'),
        ('drop',     'Drop'),
        ('skip',     'Skip'),
    ]
    session_id = models.CharField(max_length=64, db_index=True)
    step       = models.IntegerField()                    # 0=Welcome,1=Demo,2=SignIn
    event_type = models.CharField(max_length=20, choices=EVENT_TYPES)
    timestamp  = models.DateTimeField(auto_now_add=True)
    metadata   = models.JSONField(default=dict, blank=True)

    class Meta:
        ordering = ['timestamp']
        indexes  = [models.Index(fields=['session_id', 'step'])]

    def __str__(self):
        return f"[{self.session_id[:8]}] step={self.step} {self.event_type}"
