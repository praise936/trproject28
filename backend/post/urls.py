from django.urls import path
from .views import PostView

urlpatterns = [
    path('view-create/',PostView.as_view())
]