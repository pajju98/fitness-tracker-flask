import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

export async function getWorkouts() {
  const response = await axios.get(
    `${API_URL}/workouts`
  );
  return response.data;
}

export async function createWorkout(workout) {
  const response = await axios.post(
    `${API_URL}/add-workout`,
    workout
  );
  return response.data;
}

export async function editWorkout(id, duration) {
  const response = await axios.put(
    `${API_URL}/update-workout/${id}`,
    { duration: duration }
  );
  return response.data;
}

export async function removeWorkout(id) {
  const response = await axios.delete(
    `${API_URL}/delete-workout/${id}`
  );
  return response.data;
}