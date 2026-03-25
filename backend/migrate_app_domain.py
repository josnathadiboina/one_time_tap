import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), "sql_app.db")

try:
    conn = sqlite3.connect(db_path)
    c = conn.cursor()
    c.execute("ALTER TABLE applications ADD COLUMN domain VARCHAR")
    conn.commit()
    conn.close()
    print("Application Schema altered successfully.")
except Exception as e:
    print("Schema error or already migrated:", e)
