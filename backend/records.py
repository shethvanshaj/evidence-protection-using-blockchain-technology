from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import sqlite3

router = APIRouter()

# --- Database setup ---
def get_db():
    conn = sqlite3.connect("sqlcipher.db")
    conn.execute("PRAGMA key='your-encryption-key';")
    return conn


# --- Pydantic model for new record ---
class CaseRecord(BaseModel):
    case_id: str
    title: str
    status: str
    date: str


# --- GET all records ---
@router.get("/records")
def get_records():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS case_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            case_id TEXT,
            title TEXT,
            status TEXT,
            date TEXT
        )
    """)
    conn.commit()

    cursor.execute("SELECT case_id, title, status, date FROM case_records")
    rows = cursor.fetchall()

    # If no data, insert demo data
    if not rows:
        sample_data = [
            ("C-101", "Bank Fraud", "Verified", "2025-10-10"),
            ("C-102", "Cyber Attack", "Pending", "2025-10-12"),
            ("C-103", "Identity Theft", "In Review", "2025-10-13"),
        ]
        cursor.executemany(
            "INSERT INTO case_records (case_id, title, status, date) VALUES (?, ?, ?, ?)",
            sample_data,
        )
        conn.commit()
        rows = sample_data

    conn.close()
    return [{"case_id": r[0], "title": r[1], "status": r[2], "date": r[3]} for r in rows]


# --- POST new record ---
@router.post("/records")
def add_record(record: CaseRecord):
    conn = get_db()
    cursor = conn.cursor()

    # Ensure table exists
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS case_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            case_id TEXT,
            title TEXT,
            status TEXT,
            date TEXT
        )
    """)
    conn.commit()

    try:
        cursor.execute(
            "INSERT INTO case_records (case_id, title, status, date) VALUES (?, ?, ?, ?)",
            (record.case_id, record.title, record.status, record.date),
        )
        conn.commit()
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        conn.close()

    return {"message": "Case record added successfully"}
