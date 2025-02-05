import requests

url = "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc"


headers = {
    "accept": "application/json",
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMmRjYzVkZTgzODM5YmNiODM4OWM3ZThmNTQ3ZmM1YyIsIm5iZiI6MTczMzAwNzIwOC40MzYsInN1YiI6IjY3NGI5NzY4NmE2MGEwYjUyMzJiNjljYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.afqkDA_9cZeYIAKN03Dj06odHt3VRIF2wARjDOgmB9s"
}

response = requests.get(url, headers=headers)

print(response.text)