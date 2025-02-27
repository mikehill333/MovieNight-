import uuid
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_restful import Resource, Api, reqparse, fields,marshal_with, abort

#Initialise the Flask app
app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database'
app.config['SQLALCHMEY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
api = Api(app)

#Database model
class SurveysModel(db.Model):
    session_id = db.Column(db.String(36), primary_key=True) #UUID as a primary key
    genre = db.Column(db.String(80), unique=True, nullable=False)
    mood = db.Column(db.String(80), unique=True, nullable=False)

    def __repr__(self):
        return f"Survey(session_id={self.session_id}, genre = {self.genre}, mood = {self.mood})"

#Request parser for Survey
survey_args = reqparse.RequestParser()
survey_args.add_argument('genre', type=str, required=True,  help="genre cannot be blank")
survey_args.add_argument('mood', type=str, required=True,  help="mood cannot be blank")

#API Response Fields
surveyFields = {
    'session_id':fields.String,
    'genre':fields.String,
    'mood':fields.String
}

#Get session id endpoint
class GetSession(Resource):
    def post(self):
        """Generates a new session ID and returns it."""
        session_id = str(uuid.uuid4())  # Generate a unique session ID
        return {"session_id": session_id}, 201


# Simulated Movie Recommendations
movie_recommendations = {
    "action": [
        {"title": "Mad Max: Fury Road", "poster": "madmax.jpg", "background": "madmax_bg.jpg", "description": "Post-apocalyptic action thriller."}
    ],
    "comedy": [
        {"title": "Superbad", "poster": "superbad.jpg", "background": "superbad_bg.jpg", "description": "High school comedy adventure."}
    ],
    "horror": [
        {"title": "The Conjuring", "poster": "conjuring.jpg", "background": "conjuring_bg.jpg", "description": "Paranormal horror movie."}
    ],
}

# submit survey endpoint and return movies
class SubmitSurvey(Resource):
    def post(self):
        """Receives survey data, stores it in the database, and returns recommended movies."""
        args = survey_args.parse_args()
        session_id = request.json.get("session_id")

        if not session_id:
            abort(400, message="Session ID is required")

        # Check if session already exists
        existing_survey = SurveysModel.query.filter_by(session_id=session_id).first()
        if existing_survey:
            abort(409, message="Session ID already exists")

        # Store the survey data in the database
        new_survey = SurveysModel(session_id=session_id, genre=args['genre'], mood=args['mood'])
        db.session.add(new_survey)
        db.session.commit()

        # Get movie recommendations based on genre
        # recommended_movies = movie_recommendations.get(args['genre'], [])
        recommended_movies = [{"title":"Goodfellas","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/7TF4p86ZafnxFuNqWdhpHXFO244.jpg", "poster_path":"https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg" ,  "overview":"The true story of Henry Hill, a half-Irish, half-Sicilian Brooklyn kid who is adopted by neighbourhood gangsters at an early age and climbs the ranks of a Mafia family under the guidance of Jimmy Conway", "release_date": "21/12/2005","id":21, "genres":["Drama", "Crime"]},

  {"title":"Lady Vengeance ","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/wufzbjsLm0tUvbFOgGL6zzrJQe.jpg", "poster_path":"https://media.themoviedb.org/t/p/w600_and_h900_bestv2/3Oy3iLMqD79us2iAUD6fKqWebYU.jpg" ,  "overview":"Released after being wrongfully convicted and imprisoned for 13 years, a woman begins executing her elaborate plan of retribution", "release_date": "02/10/2006 ","id":22, "genres":["Horror", "Crime"]},

  {"title":"Sonic the Hedgehog 3","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/zOpe0eHsq0A2NvNyBbtT6sj53qV.jpg", "poster_path":"https://www.themoviedb.org/t/p/w1280/d8Ryb8AunYAuycVKDp5HpdWPKgC.jpg" ,  "overview":"Sonic, Knuckles, and Tails reunite against a powerful new adversary, Shadow, a mysterious villain with powers unlike anything they have faced before. With their abilities outmatched in every way, Team Sonic must seek out an unlikely alliance in hopes of stopping Shadow and protecting the planet.", "release_date": "13/11/1905","id":23, "genres":["Family", "Action"]}

]

        return {
            recommended_movies #this will be the list of movies that the backend sends
        }, 201
    

# Register endpoints
api.add_resource(GetSession, "/api/get-session")
api.add_resource(SubmitSurvey, "/api/submit-survey")


if __name__ == '__main__':
    app.run(debug=True)