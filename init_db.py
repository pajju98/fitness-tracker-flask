
from database import get_db_connection

connection = get_db_connection()
cursor = connection.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS workouts (
    id SERIAL PRIMARY KEY,
    exercise VARCHAR(255) NOT NULL,
    duration INTEGER NOT NULL
)
""")

connection.commit()

cursor.close()
connection.close()

print("PostgreSQL workouts table created successfully!")
