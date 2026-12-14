
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import WorkoutCard from "./components/WorkoutCard";
import WorkoutForm from "./components/WorkoutForm";

function App() {

  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const totalWorkouts = workouts.length;

  const totalDuration = workouts.reduce((sum, workout) => {
    return sum + workout.duration;
  }, 0);

  const averageDuration = totalWorkouts > 0
    ? Math.round(totalDuration / totalWorkouts)
    : 0;

  useEffect(() => {
    fetchWorkouts();
  }, []);

  async function fetchWorkouts() {

    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        "http://127.0.0.1:5000/workouts"
      );

      setWorkouts(response.data);

    } catch (error) {
      console.log(error);
      setError("Failed to fetch workouts");

    } finally {
      setLoading(false);
    }
  }

  async function addWorkout(newWorkout) {
    try {
      await axios.post(
        "http://127.0.0.1:5000/add-workout",
        newWorkout
      );

      await fetchWorkouts();
      return true;

    } catch (error) {
      console.log(error);
      alert("Failed to add workout");
      return false;
    }
  }

  async function deleteWorkout(id) {

    const confirmed = window.confirm(
      "Are you sure you want to delete this workout?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await axios.delete(
        `http://127.0.0.1:5000/delete-workout/${id}`
      );

      await fetchWorkouts();

    } catch (error) {
      console.log(error);
      alert("Failed to delete workout");
    }
  }

  async function updateWorkout(id) {

    const newDuration = prompt("Enter new duration");

    if (newDuration === null ||
        !Number.isInteger(Number(newDuration)) ||
        Number(newDuration) <= 0) {
      return;
    }

    try {
      await axios.put(
        `http://127.0.0.1:5000/update-workout/${id}`,
        { duration: Number(newDuration) }
      );

      await fetchWorkouts();

    } catch (error) {
      console.log(error);
      alert("Failed to update workout");
    }
  }

  return (
    <div className="container">

      <h1>My Fitness Tracker</h1>

      <div className="cards">

        <WorkoutCard
          title="Total Workouts"
          value={loading || error ? "--" : totalWorkouts}
          description="Workouts completed"
        />

        <WorkoutCard
          title="Total Duration"
          value={loading || error ? "--" : totalDuration}
          description="Minutes exercised"
        />

        <WorkoutCard
          title="Average Duration"
          value={loading || error ? "--" : averageDuration}
          description="Minutes per workout"
        />

      </div>

      <WorkoutForm addWorkout={addWorkout} />

      <h2>Workout History</h2>

      {loading ? (
        <p className="status-message">
          Loading workouts...
        </p>
      ) : error ? (
        <div className="status-message">
          <p>{error}</p>
          <button onClick={fetchWorkouts}>Retry</button>
        </div>
      ) : workouts.length === 0 ? (
        <p className="status-message">
          No workouts available. Add your first workout.
        </p>
      ) : (
        workouts.map((workout) => (
          <div className="history-card" key={workout.id}>

            <h3>{workout.exercise}</h3>
            <p>{workout.duration} minutes</p>

            <div className="workout-actions">

              <button onClick={() => updateWorkout(workout.id)}>
                Edit
              </button>

              <button onClick={() => deleteWorkout(workout.id)}>
                Delete
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default App;
