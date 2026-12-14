
function WorkoutCard(props) {
  return (
    <div className="workout-card">
      <h2>{props.title}</h2>
      <h1>{props.value}</h1>
      <p>{props.description}</p>
    </div>
  );
}

export default WorkoutCard;
