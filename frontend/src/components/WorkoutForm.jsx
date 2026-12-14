
import { useState } from "react";

function WorkoutForm(props) {

  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const newWorkout = {
      exercise: exercise,
      duration: Number(duration)
    };

    const success = await props.addWorkout(newWorkout);

    if (success) {
      setExercise("");
      setDuration("");
    }
  }

  return (
    <form className="workout-form" onSubmit={handleSubmit}>

      <h2>Add Workout</h2>

      <input
        type="text"
        placeholder="Exercise name"
        value={exercise}
        onChange={(event) => setExercise(event.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Duration in minutes"
        value={duration}
        onChange={(event) => setDuration(event.target.value)}
        min="1"
        required
      />

      <button type="submit">Add Workout</button>

    </form>
  );
}

export default WorkoutForm;
