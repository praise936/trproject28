from django.db import models
from django.contrib.auth.models import User

class Post(models.Model):
    content = models.TextField()
    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='posts'
    )
    image = models.ImageField(
        upload_to="posts/",
        null=True,
        blank=True
    )
    created_at = models.DateField(auto_now_add=True)
