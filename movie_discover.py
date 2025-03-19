'''
Functions that handle the calling of TMDB
Last Edited: 19/03/2025
Author: Fergus Young
'''
import requests, json, datetime, random


#genre to genre id conversion
genre_str_to_id = {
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

genre_id_to_str = {
        28: 'Action',
        12: 'Adventure', 
        16: 'Animation', 
        35: 'Comedy', 
        80: 'Crime', 
        99: 'Documentary', 
        18: 'Drama', 
        10751: 'Family', 
        14: 'Fantasy', 
        36: 'History', 
        27: 'Horror', 
        10402: 'Music', 
        9648: 'Mystery', 
        10749: 'Romance', 
        878: 'Science Fiction', 
        10770: 'TV Movie', 
        53: 'Thriller', 
        10752: 'War', 
        37: 'Western'
}

def get_movies(answer_dict):
    '''
    Returns a list of movies based on parameters

    PARAMETERS:
        answer_dict: a dictionary of answers
            POSSIBLE KEYS:
                "genres": Array of genre strings,
                "runtime", String Value of hour range (e.g. '1-2')
                "adult", Bool (can be string or just bool)
                "release_date_range": Array of release date, [0] = start, [1] = end, [0] = "1900" for no lower bound, [1] = current year for no upper bound (upper bound is today, so all films have been released)
                "certification" : Dictionary of form:
                    "country": "Country code that certification is linked to, defaults to GB"
                    "rating": "Singular rating, not used in conjuction with lb and ub"
                    "lb": "Lower bound for rating, not used in conjunction with rating"
                    "ub": "Upper bound for rating, not used in conjunction with rating"
                "country_of_origin" : Country code as a string 
    RETURNS:
        response_dict["results"]:  a dictionary representation of a json object of movies, which contains only the needed keys
    '''
    
    #default filters
    filters = {
        "page": 1,
        "language": "en-US",
    }


    #checks to see if a key exists in dictionary, then assigns the value to the filter dictionary
    if "genres" in answer_dict.keys():

        #gets the genre key from the answer dict then uses genres dict to get the genre ID
        #uses list concat with the join function to place | between options to allow for OR between genres
        filters["with_genres"] = "|".join([str(genre_str_to_id[genre_str]) for genre_str in answer_dict["genres"]])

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

    if "release_date_range" in answer_dict.keys():
        #if date is 1900 (the minimum the user can select) no lower bound is set
        if answer_dict["release_date_range"][0] != 1900:
            #sets to start of year
            filters["release_date.gte"] = f"{answer_dict["release_date_range"][0]}-01-01"
        #checks to see if the year is the current year
        if str(answer_dict["release_date_range"][1]) == datetime.datetime.now().strftime("%Y"):
            #sets it to current date to ensure all films have been released
            filters["release_date.lte"] = datetime.datetime.now().strftime("%Y-%m-%d")
        else:
            #sets it to the end of the year selected
            filters["release_date.lte"] = f"{answer_dict["release_date_range"][1]}-12-31"

    if "certification" in answer_dict.keys():
        if "country" in answer_dict["certification"].keys():
            filters["certification_country"] = answer_dict["certification"]["country"]
        else:
            filters["certification_country"] = "GB" 
            #default value, if country and certification don't match then no certification filters are applied
        if "rating" in answer_dict["certification"].keys():
            filters["certification"] = answer_dict["certification"]["rating"]
        if "lb" in answer_dict["certification"].keys():
            filters["certification.gte"] = answer_dict["certification"]["lb"]
        if "ub" in answer_dict["certification"].keys():
            filters["certification.lte"] = answer_dict["certification"]["ub"]

    if "country_of_origin" in answer_dict.keys():
        filters["with_origin_country"] = answer_dict["country_of_origin"]


    urlType = "discover/movie?"

    #only selects from top 20 pages max to ensure good films selected (this is 400 films so still broad enough)
    random_max = 20
    #returns first page if no full page
    while random_max >= 1:
        #randomly selects a page
        filters["page"] = random.randint(1, random_max)
        response_dict = apiCall(urlType, filters)
        #full page of responses
        if len(response_dict["results"]) >= 20:
            break
        #if not full page, makes sure next page selected is lower index
        random_max = filters["page"] - 1


    #list of keys that need returning
    keys_to_keep = ("backdrop_path", "id", "title", "overview", "poster_path", "release_date", "genre_ids")

    #this results in less memory usage as a duplicate dictionary is not created
    #this also allows the responses to include more or less keys over time, as long as the keys to keep remain constant
    #loops through each movie dictionary
    for response_item in response_dict["results"]:
        filterResponse(response_item, keys_to_keep)
        if "genre_ids" in response_item.keys():
            response_item["genres"] = genreIdToStringArray(response_item["genre_ids"])
            response_item.pop("genre_ids", None)

    return response_dict["results"]

def apiCall(urlType, filters):
    '''
    Makes a GET request to TMDb API with the specified filters

    PARAMETERS:
        urlType: The type of the API to be called
        filters: A dictionary of query parameters to filter the API request

    RETURNS:
        response_dict: The JSON response from the API as a dictionary, which contains the requested data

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
    print(url)
    return response_dict

def filterResponse(response_item, keys_to_keep):
    '''
    Filters response_item by removing all keys that are not in keys_to_keep

    PARAMETERS:
        response_item: The dictionary from which unwanted keys are removed
        keys_to_keep: A tuple of keys that should be retained in the dictionary

    RETURNS:
        None: dict is passed by reference so no result needs to be returned
    '''
    #creates a list of the keys to avoid errors with iterating over a changing dictionary
    for key in list(response_item.keys()):
        if key not in keys_to_keep: 
            response_item.pop(key, None)

def genreIdToStringArray(genre_ids):
    '''
    Converts genre ids to genre strings

    PARAMETERS:
        genre_ids: An array of genre ids

    RETURNS:
        output_array: An array of genre strings corresponding to the input ids
    '''
    output_array = []
    for genre_id in genre_ids:
        output_array.append(genre_id_to_str[genre_id])
    return output_array

def mergeKeyArraysToArrayWithFilter(dictionary, keys_to_merge, merge_key, keys_to_keep):
    '''
    Merges keys into one key which contains an array, filters the objects that are being merged

    PARAMETERS:
        dictionary: The dictionary which contains the keys to merge
        keys_to_merge: A tuple of keys that need merging
        merge_key: The key where the result of the merge will be placed
        keys_to_keep: A tuple of keys that need removing during the object filtering

    RETURNS: 
        None: dict is passed by reference so no result needs to be returned
    '''
    dictionary[merge_key] = []
    for key in keys_to_merge:
        if key in dictionary.keys():
            for item in dictionary[key]:
                filterResponse(item, keys_to_keep)
                dictionary[merge_key].append(item)
            dictionary.pop(key, None)

def getWatchProviderByID(id):
    '''
    Returns a dictionary of watch providers for a given movie

    PARAMETERS:
        id: The id of the movie, either string or integer

    RETURNS:
        response["results"]: a dictionary representation of a json object of watch providers, which contains only the needed keys
    '''
    urlType = f"movie/{id}/watch/providers"
    response = apiCall(urlType, {})
    keys_to_keep = ("logo_path", "provider_name")
    keys_to_merge = ("flatrate", "rent", "buy")
    for country_dict in response["results"].values():
        mergeKeyArraysToArrayWithFilter(country_dict, keys_to_merge, "providers", keys_to_keep)
    return response["results"]


def getCastByID(id):
    '''
    Returns a dictionary of cast for a given movie

    PARAMETERS:
        id: The id of the movie, either string or integer

    RETURNS:
        response["cast"]: a dictionary representation of a json object of cast, which contains only the needed keys
    '''
    urlType = f"movie/{id}/credits"
    response = apiCall(urlType, {})
    keys_to_keep = ("id", "name", "character")
    for cast_member in response["cast"]:
        filterResponse(cast_member, keys_to_keep)
    return response["cast"]

def getCeritficationByCountry(country):
    '''
    Returns an array of Certification Ratings in order for a specified country

    PARAMETERS:
        country: the country ID for the certifications

    RETURNS:
        output_array: An array of Certification Strings in order, empty array if error (i.e. incorrect country code)
    '''
    urlType = f"certification/movie/list"
    response = apiCall(urlType, {})
    if "certifications" in response.keys():
        if country in response["certifications"].keys():
            output_array = [item["certification"] for item in sorted(response["certifications"][country], key=lambda x: x["order"])]
            return output_array

    return []



#testing purposes
if __name__ == "__main__":
    # print(get_movies({"genres":["Comedy"],
    #                 "adult":"False", 
    #                 "runtime": "1-2", 
    #                 "release_date_range": [1900, 2025], 
    #                 "certification": {"country" : "GB", "lb" : "PG", "ub": "15"}}))
    # print(get_movies({"release_date_range": [1900, 1880]}))
    # print(getWatchProviderByID(1241982))
    # print(getCastByID(1241982))
    print(getCeritficationByCountry("GB"))