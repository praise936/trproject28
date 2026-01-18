
# backend/user/urls.py
from django.urls import path
from .views import RegisterView,CurrentUserView
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView

urlpatterns = [
    path('login/',TokenObtainPairView.as_view()),
    path('token/refresh/',TokenRefreshView.as_view()),
    path('register/',RegisterView.as_view()),
    path('detail/',CurrentUserView.as_view()),
]