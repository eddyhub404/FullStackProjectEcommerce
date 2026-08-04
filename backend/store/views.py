from django.shortcuts import render
from django.http import HttpResponse, JsonResponse


def home(request):
    data = {
        "content": "Welcome to the home page!",
    }
    return JsonResponse(data)
