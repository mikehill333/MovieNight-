import requests, json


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

def get_movies (answer_dict):
    '''
    Returns a list of movies based on parameters
    PARAMETERS:
    answer_dict - a dictionary of answers
    POSSIBLE KEYS:
    "genre",
    "runtime",
    "adult"
    RETURN:
    json object of movies
    '''
    #default filters
    filters = {
        "page": 1,
        "language": "en-US"
    }
    


    #checks to see if a key exists in dictionary, then assigns the value to the filter dictionary
    if "genre" in answer_dict.keys():
        #gets the genre key from the answer dict then uses genres dict to get the genre ID
        filters["with_genres"] = genres[answer_dict["genre"]]

    if "runtime" in answer_dict.keys():
        #converts runtime range to lte and gte paramters
        if answer_dict["runtime"] == "0-1":
            filters["with_runtime.lte"] = 60
        elif answer_dict["runtime"] == "1-2":
            filters["with_runtime.gte"] = 60
            filters["with_runtime.lte"] = 120
        elif answer_dict["runtime"] == "2+":
            filters["with_runtime.gte"] = 120

    if "adult" in answer_dict.keys(): 
        filters["include_adult"] = answer_dict["adult"]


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


    response_dict = json.loads(response.text)


    #list of keys that need returning
    keys_to_keep = ("backdrop_path", "id", "title", "overview", "poster_path")



    #this results in less memory usage as a duplicate dictionary is not created
    #this also allows the responses to include more or less keys over time, as long as the keys to keep remain constant
    #loops through each movie dictionary
    for response_item in response_dict["results"]:
        #creates a list of the keys to avoid errors with iterating over a changing dictionary
        for key in list(response_item.keys()):
            if key not in keys_to_keep: 
                response_item.pop(key, None)



    print("")
    print("")
    print(response_dict["results"])
    print("")
    print("")
    print(response.text)


get_movies({"genre":"Drama", "adult":"False", "runtime": "0-1"})