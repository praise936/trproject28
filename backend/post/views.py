from django.shortcuts import render
from .serializers import PostSerializer
from rest_framework import generics,permissions
from .models import Post

class PostView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    queryset = Post.objects.all()
    serializer_class = PostSerializer
class SelectedUserPost(generics.RetrieveAPIView):
    permission_classes = [permissions.IsAuthenticated]
    queryset = Post.objects.filter(creator = request.user)
    serializer_class = PostSerializer



