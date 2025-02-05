def get_movies (ans1, ans2, ans3, ans4, ans5):
    filters = {
        "page": 1,
        "language": "en-US"
    }
    filters["with_genres"] = ans1
    filters["with_cast"] = ans2
    if ans3 == "0-1":
        filters["with_runtime.lte"] = 60
    elif ans3 == "1-2":
        filters["with_runtime.gte"] = 60
        filters["with_runtime.lte"] = 120
    elif ans3 == "2+":
        filters["with_runtime.gte"] = 120


    