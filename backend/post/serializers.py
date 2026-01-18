from rest_framework import serializers
from .models import Post
from user.serializers import ViewUserSerializer


class PostSerializer(serializers.ModelSerializer):
    author = ViewUserSerializer(read_only = True)
    class Meta:
        model = Post
        fields = ['content','author','image']
class ViewSinglePostSerializer(serializers.ModelSerializer):
    author = ViewUserSerializer(read_only = True, source = 'request.user')
    class Meta:
        model = Post
        fields = ['content','author','image']
        
    def create(self, validated_data):
        validated_data['author'] = self.context['request'].user
        return Post.objects.create(**validated_data)

    