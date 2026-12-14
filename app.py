
from flask import Flask, jsonify
from flask_cors import CORS
from routes.workout_routes import workout_bp

app = Flask(__name__)

CORS(app, origins=["http://localhost:5173"])

app.register_blueprint(workout_bp)

@app.route('/')
def home():
    return jsonify({"message": "Fitness Tracker API is running"})

if __name__ == '__main__':
    app.run(debug=True)

