from flask import Blueprint, jsonify, request
from database import get_db_connection

workout_bp = Blueprint('workouts', __name__)

@workout_bp.route('/workouts', methods=['GET'])
def get_workouts():

    connection = get_db_connection()

    workouts = connection.execute(
        "SELECT * FROM workouts"
    ).fetchall()

    connection.close()

    return jsonify([dict(workout) for workout in workouts])

@workout_bp.route('/add-workout', methods=['POST'])
def add_workout():

    data = request.get_json()

    if not data or "exercise" not in data or "duration" not in data:
        return jsonify({"error": "Exercise and duration are required"}), 400

    connection = get_db_connection()

    connection.execute(
        "INSERT INTO workouts (exercise, duration) VALUES (?, ?)",
        (data["exercise"], data["duration"])
    )

    connection.commit()
    connection.close()

    return jsonify({"message": "Workout added successfully"}), 201

@workout_bp.route('/update-workout/<int:id>', methods=['PUT'])
def update_workout(id):

    data = request.get_json()

    if not data or "duration" not in data:
        return jsonify({"error": "Duration is required"}), 400

    connection = get_db_connection()

    cursor = connection.execute(
        "UPDATE workouts SET duration=? WHERE id=?",
        (data["duration"], id)
    )

    connection.commit()

    if cursor.rowcount == 0:
        connection.close()
        return jsonify({"error": "Workout not found"}), 404

    connection.close()

    return jsonify({"message": "Duration changed successfully"}), 200

@workout_bp.route('/delete-workout/<int:id>', methods=['DELETE'])
def delete_workout(id):

    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM workouts WHERE id=?",
        (id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Workout not found"}), 404

    return jsonify({"message": "Workout deleted successfully"}), 200