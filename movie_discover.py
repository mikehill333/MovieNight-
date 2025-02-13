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


    urlType = "discover/movie?"

    response_dict = apiCall(urlType, filters)

    #list of keys that need returning
    keys_to_keep = ("backdrop_path", "id", "title", "overview", "poster_path")

    #this results in less memory usage as a duplicate dictionary is not created
    #this also allows the responses to include more or less keys over time, as long as the keys to keep remain constant
    #loops through each movie dictionary
    for response_item in response_dict["results"]:
        filterResponse(response_item, keys_to_keep)

    return response_dict["results"]

def apiCall(urlType, filters):
    '''
    Makes a GET request to TMDb API with the specified filters

    Arguments passed to the function:
        urlType: The type of the API to be called
        filters: A dictionary of query parameters to filter the API request

    Returns:
        dict: The JSON response from the API as a dictionary, which contains the requested data

    '''
    url = "https://api.themoviedb.org/3/"
    url += urlType
    for index, (key, value) in enumerate(filters.items()):
        if index != 0:
            url += "&"
        url += f"{key}={value}"
    headers = {
    "accept": "application/json",
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMmRjYzVkZTgzODM5YmNiODM4OWM3ZThmNTQ3ZmM1YyIsIm5iZiI6MTczMzAwNzIwOC40MzYsInN1YiI6IjY3NGI5NzY4NmE2MGEwYjUyMzJiNjljYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.afqkDA_9cZeYIAKN03Dj06odHt3VRIF2wARjDOgmB9s"
    }
    response = requests.get(url, headers=headers)
    response_dict = json.loads(response.text)
    return response_dict

def filterResponse(response_item, keys_to_keep):
    '''
    Filters response_item by removing all keys that are not in keys_to_keep

    Arguments passed to the function:
        response_item: The dictionary from which unwanted keys are removed
        keys_to_keep: A list of keys that should be retained in the dictionary

    Returns:
        dict: The updated dictionary with only the keys present in the keys_to_keep list
    '''
    #creates a list of the keys to avoid errors with iterating over a changing dictionary
    for key in list(response_item.keys()):
        if key not in keys_to_keep: 
            response_item.pop(key, None)

def mergeKeyArraysToArrayWithFilter(dictionary, keys_to_merge, merge_key, keys_to_keep):
    dictionary[merge_key] = []
    for key in keys_to_merge:
        if key in dictionary.keys():
            for item in dictionary[key]:
                filterResponse(item, keys_to_keep)
                dictionary[merge_key].append(item)
            dictionary.pop(key, None)

def getWatchProviderByID(id):
    urlType = f"movie/{id}/watch/providers"
    response = apiCall(urlType, {})
    keys_to_keep = {"logo_path", "provider_name"}
    keys_to_merge = {"flatrate", "rent", "buy"}
    for country_dict in response["results"].values():
        mergeKeyArraysToArrayWithFilter(country_dict, keys_to_merge, "providers", keys_to_keep)
    return response["results"]


def getCreditsByID(id):
    urlType = f"movie/{id}/credits"
    response = apiCall(urlType, {})
    keys_to_keep = {"id", "name", "character"}
    for cast_member in response["cast"]:
        filterResponse(cast_member, keys_to_keep)
    return response["cast"]


print(get_movies({"genre":"Drama", "adult":"False", "runtime": "0-1"}))
print(getWatchProviderByID(1241982))
print(getCreditsByID(1241982))