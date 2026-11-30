
        // GET: Fetch all workouts
        async function getWorkouts() {

            const response = await fetch('/workouts');

            const data = await response.json();

            let output = "";

            data.forEach(workout => {

                output += `
                    <div>
                        <h3>${workout.exercise}</h3>

                        <p>Duration: ${workout.duration} minutes</p>

                        <input
                            type="number"
                            id="duration-${workout.id}"
                            placeholder="New duration"
                        >

                        <button onclick="updateWorkout(${workout.id})">
                            Update
                        </button>
                        <button onclick="deleteWorkout(${workout.id})">
                           Delete
                        </button>

                        <hr>
                    </div>
                `;

            });

            document.getElementById('workouts').innerHTML = output;
        }
        async function deleteWorkout(id) {

    const response = await fetch(`/delete-workout/${id}`, {
        method: 'DELETE'
    });

    const data = await response.json();

    alert(data.message || data.error);

    if (response.ok) {
        getWorkouts();
    }
}


        // POST: Add a new workout
     
async function addWorkout() {
    const exercise = document.getElementById('exercise').value.trim();
    const duration = Number(document.getElementById('duration').value);

    if (!exercise) {
        alert("Please enter an exercise");
        return;
    }

    if (!Number.isFinite(duration) || duration <= 0) {
        alert("Please enter a valid duration");
        return;
    }

    const response = await fetch('/add-workout', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            exercise: exercise,
            duration: duration
        })
    });

    const data = await response.json();

    alert(data.message || data.error);
}

        
function testConnection() {
    alert("JavaScript is connected successfully!");
}

        // PUT: Update workout duration
        async function updateWorkout(id) {

            const duration = document.getElementById(`duration-${id}`).value;

            if (!duration || Number(duration) <= 0) {
                alert("Please enter a valid duration");
                return;
            }

            const response = await fetch(`/update-workout/${id}`, {

                method: 'PUT',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    duration: Number(duration)
                })

            });

            const data = await response.json();

            alert(data.message || data.error);

            if (response.ok) {
                getWorkouts();
            }

        }