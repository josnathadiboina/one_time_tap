import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), "sql_app.db")
print(f"Connecting to {db_path}...")

try:
    conn = sqlite3.connect(db_path)
    c = conn.cursor()
    
    try:
        c.execute("ALTER TABLE jobs ADD COLUMN domain VARCHAR")
        print("Successfully added domain column to jobs.")
    except Exception as e:
        print(f"domain column skip/error: {e}")

    conn.commit()
    conn.close()
    print("Migration complete.")
except Exception as e:
    print(f"Database connection error: {e}")
