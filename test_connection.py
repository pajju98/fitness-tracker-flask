
from database import get_db_connection

try:
    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute("SELECT version()")

    result = cursor.fetchone()

    print("PostgreSQL connected successfully!")
    print(result["version"])

    cursor.close()
    connection.close()

except Exception as error:
    print("Database connection failed:")
    print(error)


