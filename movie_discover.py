import requests


#genre to genre id conversion
genres = {
        'Action': 28, 
        'Adventure': 12, 
        'Animation': 16, 
        'Comedy': 35, 
        'Crime': 80, 
        'Documentary': 99, 
        'Drama': 18, 
        'Family': 10751, 
        'Fantasy': 14, 
        'History': 36, 
        'Horror': 27, 
        'Music': 10402, 
        'Mystery': 9648, 
        'Romance': 10749, 
        'Science Fiction': 878, 
        'TV Movie': 10770, 
        'Thriller': 53, 
        'War': 10752, 
        'Western': 37
}

def get_movies (ans1, ans2, ans3, ans4, ans5):
    '''
    Returns a list of movies based on parameters
    PARAMETERS:
    ans1 = string:Genre name
    ans2 = string:Cast name
    ans3 = string:Hour range for runtime
    ans4 = boolean:Adult films included?
    ans5 =  array of strings:Watch providers
    RETURN:
    json object of movies
    '''
    #default filters
    filters = {
        "page": 1,
        "language": "en-US"
    }
    #assigns ans1 and ans2 to the filter dictionary
    filters["with_genres"] = genres[ans1]
    # filters["with_cast"] = ans2

    #converts runtime range to lte and gte paramters
    if ans3 == "0-1":
        filters["with_runtime.lte"] = 60
    elif ans3 == "1-2":
        filters["with_runtime.gte"] = 60
        filters["with_runtime.lte"] = 120
    elif ans3 == "2+":
        filters["with_runtime.gte"] = 120

    # filters["include_adult"] = ans4

    # #default for testing purposes
    # filters["watch_region"] = "GB"
    # #uses | for 'OR'
    # filters["with_watch_providers"] = "|".join(ans5)


    url = "https://api.themoviedb.org/3/discover/movie?"


    for index, (key, value) in enumerate(filters.items()):
        if index != 0:
            url += "&"
        url += f"{key}={value}"

    headers = {
    "accept": "application/json",
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMmRjYzVkZTgzODM5YmNiODM4OWM3ZThmNTQ3ZmM1YyIsIm5iZiI6MTczMzAwNzIwOC40MzYsInN1YiI6IjY3NGI5NzY4NmE2MGEwYjUyMzJiNjljYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.afqkDA_9cZeYIAKN03Dj06odHt3VRIF2wARjDOgmB9s"
    }

    print(url)

    response = requests.get(url, headers=headers)

    print(response.text)


get_movies("Comedy", "Adam Sandler", "1-2", True, ["Netflix", "Disney Plus"])