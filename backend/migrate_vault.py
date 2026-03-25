import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), "sql_app.db")

try:
    conn = sqlite3.connect(db_path)
    c = conn.cursor()
    c.execute("""
    CREATE TABLE IF NOT EXISTS document_vaults (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        file_name VARCHAR,
        file_type VARCHAR,
        url VARCHAR,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)
    conn.commit()
    conn.close()
    print("Vault Document migration finished.")
except Exception as e:
    print(e)
