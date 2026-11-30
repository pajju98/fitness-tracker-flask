import sqlite3

connection = sqlite3.connect("fitness.db")

cursor = connection.cursor()
cursor.execute("""
CREATE TABLE IF NOT EXISTS workouts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exercise TEXT,
    duration INTEGER
)
""")

print("Table created successfully!")
cursor.execute(
    "INSERT INTO workouts (exercise, duration) VALUES (?, ?)",
    ("swimming", 40)
)
cursor.execute(
    "INSERT INTO workouts (exercise, duration) VALUES (?, ?)",
    ("cycling", 50)
)
print("Workout added successfully!")

cursor.execute("SELECT * FROM workouts")

workouts = cursor.fetchall()

print("WorkOut After Added")
for workout in workouts:
 print(workout)

cursor.execute(
    "UPDATE workouts SET duration = ? WHERE id = ?",
    (45, 1)
)
print("Updated Database Successfully")
cursor.execute("SELECT * FROM workouts")

workouts = cursor.fetchall()
print("Workouts after Updation")
for workout in workouts:
 print(workout)
cursor.execute(
    "DELETE FROM workouts WHERE id = ?",
    (2,)
)
print("Deleted successfully")
cursor.execute("SELECT * FROM workouts")

workouts = cursor.fetchall()
print("Workout After Deletion:")
for workout in workouts:
 print(workout)



connection.close()