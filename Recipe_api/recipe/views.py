from django.http import Http404
from django.shortcuts import render
from recipe.models import Recipe,Review
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly,IsAuthenticated
from rest_framework.views import APIView
from recipe.serializers import RecipeSerializer,UserSerializer,ReviewSerializer
from rest_framework import status
from django.db.models import Q
from django.contrib.auth.models import User



# Create your views here.


# class RecipeList(APIView):
#
#     def get(self,request):
#         r=Recipe.objects.all()
#         s=RecipeSerializer(r,many=True)
#         return Response(s.data,status=status.HTTP_200_OK)
#     def post(self,request):
#         s=RecipeSerializer(data=request.data)
#         if s.is_valid():
#             s.save()
#             return Response(s.data,status=status.HTTP_201_CREATED)
#         return Response(s.errors,status=status.HTTP_400_BAD_REQUEST)

# class RecipeDetail(APIView):
#     def get_recipe(self,pk):
#         try:
#             return Recipe.objects.get(pk=pk)
#         except:
#             raise Http404
#     def get(self,request,pk):
#         r=self.get_recipe(pk)
#         s=RecipeSerializer(r)
#         return Response(s.data,status=status.HTTP_200_OK)
#     def put(self,request,pk):
#         r=self.get_recipe(pk)
#         s=RecipeSerializer(r,data=request.data)
#         if s.is_valid():
#             s.save()
#             return Response(s.data,status=status.HTTP_200_OK)
#         return Response(s.errors,status=status.HTTP_400_BAD_REQUEST)
#     def delete(self,request,pk):
#         r=self.get_recipe(pk)
#         r.delete()
#         return Response(status=status.HTTP_204_NO_CONTENT)

class RecipeView(viewsets.ModelViewSet):
    # permission_classes = [IsAuthenticated]
    queryset = Recipe.objects.all()
    serializer_class = RecipeSerializer

class UserView(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer

class CreateReview(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    queryset= Review.objects.all()
    serializer_class = ReviewSerializer

    def perform_create(self,serializer):
        serializer.save(user=self.request.user)
class ReadReview(APIView):
    def get(self,request,pk):
        try:
            recipe = Recipe.objects.get(pk=pk)
        except:
            raise Http404
        r=Review.objects.filter(recipe=recipe)
        se = ReviewSerializer(r,many=True)
        return Response(se.data,status=status.HTTP_200_OK)


class SearchRecipe(APIView):
    permission_classes = [IsAuthenticated]
    def get(self,request):
        query=self.request.query_params.get('search')
        if query:
            recipe=Recipe.objects.filter(Q(title__icontains=query)|
                                         Q(ingredients__icontains=query)|
                                         Q(instructions__icontains=query)|
                                         Q(meal_type__icontains=query)|
                                         Q(cuisine__icontains=query))
            if not recipe.exists():
                return Response({'msg':'Recipe not found'},status=status.HTTP_200_OK)
            b=RecipeSerializer(recipe,many=True,context={'request':request})
            return Response(b.data,status=status.HTTP_200_OK)
        else:
            return Response({'msg': 'Recipe not found'}, status=status.HTTP_200_OK)

class LogoutView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self,request):
        self.request.user.auth_token.delete()
        return Response({'msg':'logout success'},status=status.HTTP_200_OK)

