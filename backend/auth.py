from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from jose import JWTError, jwt
from passlib.context import CryptContext
from datetime import datetime, timedelta
import sqlite3

# JWT Configuration
SECRET_KEY = "YOUR_SECRET_KEY_32+_CHARS_LONG"  # replace with strong secret
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

# Router and password context
router = APIRouter()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Models for JSON input
class UserRegister(BaseModel):
    username: str
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

# Database helper
def get_db():
    conn = sqlite3.connect("sqlcipher.db")
    conn.execute("PRAGMA key='your-encryption-key';")
    return conn

# Password helpers
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password[:72])  # truncate for bcrypt

def get_password_hash(password):
    return pwd_context.hash(password[:72])  # truncate for bcrypt

# JWT helper
def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

# ---------------------------
# REGISTER
# ---------------------------
@router.post("/register")
def register(user: UserRegister):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute(
        "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password TEXT)"
    )
    hashed_pw = get_password_hash(user.password)
    try:
        cursor.execute("INSERT INTO users (username, password) VALUES (?, ?)", (user.username, hashed_pw))
        conn.commit()
        conn.close()
        return {"message": "User registered successfully"}
    except sqlite3.IntegrityError:
        conn.close()
        raise HTTPException(status_code=400, detail="Username already exists")

# ---------------------------
# LOGIN
# ---------------------------
@router.post("/login")
def login(user: UserLogin):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT password FROM users WHERE username=?", (user.username,))
    row = cursor.fetchone()
    conn.close()
    if not row or not verify_password(user.password, row[0]):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    access_token = create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

# ---------------------------
# VERIFY TOKEN
# ---------------------------
@router.get("/verify-token")
def verify_token(token: str):
    try:
        jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return {"valid": True}
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
