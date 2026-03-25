import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), "sql_app.db")
print(f"Connecting to {db_path}...")

try:
    conn = sqlite3.connect(db_path)
    c = conn.cursor()
    
    try:
        c.execute("ALTER TABLE users ADD COLUMN skills VARCHAR")
        print("Successfully added skills column.")
    except Exception as e:
        print(f"skills column error: {e}")
        
    try:
        c.execute("ALTER TABLE users ADD COLUMN experience_years INTEGER DEFAULT 0")
        print("Successfully added experience_years column.")
    except Exception as e:
        print(f"experience_years error: {e}")

    conn.commit()
    conn.close()
    print("Migration complete.")
except Exception as e:
    print(f"Database connection error: {e}")
