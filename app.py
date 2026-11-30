from flask import Flask, render_template
from routes.workout_routes import workout_bp

app = Flask(__name__)

app.register_blueprint(workout_bp)

@app.route('/')
def home():
    return render_template('index.htm')

if __name__ == '__main__':
    app.run(debug=True)