from recipe.models import Recipe,Review
from django.contrib.auth.models import User
from rest_framework import serializers

class RecipeSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField('get_image_url')
    class Meta:
        model = Recipe
        fields = "__all__"

    def get_image_url(self, obj):
        request = self.context.get('request')
        photo_url = obj.image.url
        return request.build_absolute_uri(photo_url)

class ReviewSerializer(serializers.ModelSerializer):
    user=serializers.CharField(read_only=True)
    class Meta:
        model = Review
        fields = ['recipe','rating','comments','user']

class UserSerializer(serializers.ModelSerializer):
    # password=serializers.CharField(write_only=True)
    class Meta:
        model = User
        fields = ('username','email','first_name','last_name','password')
        def create(self,validated_data):
            users=User.objects.create_user(username=validated_data['username']
                                           ,email=validated_data['email'],
                                           first_name=validated_data['first_name'],
                                           last_name=validated_data['last_name'],
                                           password=validated_data['password'])
            return users
