import uuid
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_restful import Resource, Api, reqparse, fields,marshal_with, abort

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database'
db = SQLAlchemy(app)
api = Api(app)

class SurveysModel(db.Model):
    session_id = db.Column(db.String(36), primary_key=True) #UUID as a primary key
    genre = db.Column(db.String(80), unique=True, nullable=False)
    mood = db.Column(db.String(80), unique=True, nullable=False)

    def __repr__(self):
        return f"Survey(session_id={self.session_id}, genre = {self.genre}, mood = {self.mood})"

survey_args = reqparse.RequestParser()
survey_args.add_argument('genre', type=str, required=True,  help="genre cannot be blank")
survey_args.add_argument('mood', type=str, required=True,  help="mood cannot be blank")

surveyFields = {
    'session_id':fields.String,
    'genre':fields.String,
    'mood':fields.String
}

class Session(Resource):
    def post(self):
        session_id = str(uuid.uuid4()) #generate a uniques session id
        return jsonify({"session_id": session_id})
    
api.add_resource(Session, "/api/get-session")

class Surveys(Resource):
    @marshal_with(surveyFields)
    def get(self):
        Surveys = SurveysModel.query.all()
        return Surveys
    
    @marshal_with(surveyFields)
    def post(self):
        args = survey_args.parse_args()
        survey = SurveysModel(genre=args["genre"], mood=args["mood"])
        db.session.add(survey)
        db.session.commit()
        surveys = SurveysModel.query.all()
        return surveys, 201

class Survey(Resource):
    @marshal_with(surveyFields)
    def get(self, id):
        survey = SurveysModel.query.filter_by(id=id).first()
        if not survey:
            abort(404)
        return survey
    
    @marshal_with(surveyFields)
    def patch(self, id):
        args = survey_args.parse_args()
        survey = SurveysModel.query.filter_by(id=id).first()
        if not survey:
            abort(404)
        survey.genre = args["genre"]
        survey.mood = args["mood"]
        db.session.commit()
        return survey
    
    @marshal_with(surveyFields)
    def delete(self, id):
        survey = SurveysModel.query.filter_by(id=id).first()
        if not survey:
            abort(404)
        db.session.delete(survey)
        db.session.commit()
        surveys = SurveysModel.query.all()
        return surveys, 200
    
api.add_resource(Surveys, '/api/Surveys')
api.add_resource(Survey, '/api/Surveys/<string:id>')

@app.route('/api')
def homeApi():
    return '<h1>Our Flask API</h1>'

# @app.route('/api/submit-survey', methods=['POST'])
# def submit_survey():
#     data = request.get_json()

#     genre = data.get('genre')
#     mood = data.get('mood')

#     print(f"data received: {genre}, {mood}")

#     return jsonify({"status": "success", "message": "Survey data received successfully"})

if __name__ == '__main__':
    app.run(debug=True)