
from flask import Blueprint, jsonify, request
from database import get_db_connection

workout_bp = Blueprint('workouts', __name__)


# GET: Fetch all workouts
@workout_bp.route('/workouts', methods=['GET'])
def get_workouts():
    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute("SELECT * FROM workouts")
    workouts = cursor.fetchall()

    cursor.close()
    connection.close()

    return jsonify(workouts), 200


# POST: Add a new workout
@workout_bp.route('/add-workout', methods=['POST'])
def add_workout():
    data = request.get_json()

    if not data or "exercise" not in data or "duration" not in data:
        return jsonify({"error": "Exercise and duration are required"}), 400

    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "INSERT INTO workouts (exercise, duration) VALUES (%s, %s)",
        (data["exercise"], data["duration"])
    )

    connection.commit()

    cursor.close()
    connection.close()

    return jsonify({"message": "Workout added successfully"}), 201


# PUT: Update workout duration
@workout_bp.route('/update-workout/<int:id>', methods=['PUT'])
def update_workout(id):
    data = request.get_json()

    if not data or "duration" not in data:
        return jsonify({"error": "Duration is required"}), 400

    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "UPDATE workouts SET duration = %s WHERE id = %s",
        (data["duration"], id)
    )

    connection.commit()

    if cursor.rowcount == 0:
        cursor.close()
        connection.close()
        return jsonify({"error": "Workout not found"}), 404

    cursor.close()
    connection.close()

    return jsonify({"message": "Duration changed successfully"}), 200


# DELETE: Delete a workout
@workout_bp.route('/delete-workout/<int:id>', methods=['DELETE'])
def delete_workout(id):
    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "DELETE FROM workouts WHERE id = %s",
        (id,)
    )

    connection.commit()

    if cursor.rowcount == 0:
        cursor.close()
        connection.close()
        return jsonify({"error": "Workout not found"}), 404

    cursor.close()
    connection.close()

    return jsonify({"message": "Workout deleted successfully"}), 200
