import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), "sql_app.db")
print(f"Connecting to {db_path}...")

try:
    conn = sqlite3.connect(db_path)
    c = conn.cursor()
    
    # Attempt to add trust_score
    try:
        c.execute("ALTER TABLE users ADD COLUMN trust_score INTEGER DEFAULT 0")
        print("Successfully added trust_score column to users.")
    except Exception as e:
        print(f"trust_score column skip/error: {e}")
        
    # Attempt to add biometric_verified
    try:
        c.execute("ALTER TABLE users ADD COLUMN biometric_verified BOOLEAN DEFAULT 0")
        print("Successfully added biometric_verified column to users.")
    except Exception as e:
        print(f"biometric_verified column skip/error: {e}")

    conn.commit()
    conn.close()
    print("Migration complete.")
except Exception as e:
    print(f"Database connection error: {e}")
