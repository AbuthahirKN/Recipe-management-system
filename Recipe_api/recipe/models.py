from django.db import models
from django.contrib.auth.models import User
# Create your models here.
class Recipe(models.Model):
    image = models.ImageField(upload_to='recipes')
    title=models.CharField(max_length=100)
    ingredients=models.TextField()
    instructions=models.TextField()
    meal_type = models.CharField(max_length=50)
    cuisine = models.CharField(max_length=50)

    def __str__(self):
        return self.title

class Review(models.Model):
    recipe=models.ForeignKey(Recipe,on_delete=models.CASCADE)
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    rating=models.IntegerField()
    comments=models.TextField()
    created=models.DateTimeField(auto_now_add=True)