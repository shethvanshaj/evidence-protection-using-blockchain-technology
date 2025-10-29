from fastapi import FastAPI, File, UploadFile, Form, Depends
import requests, hashlib, os
from sqlalchemy.orm import Session
from database import Base, engine, get_db
from models import Evidence
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


# CORS middleware for frontend access
origins = ["http://localhost:5173"]  # React dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables
Base.metadata.create_all(bind=engine)

IPFS_API = "http://127.0.0.1:5001/api/v0/add"

@app.post("/upload")
async def upload_file(
    file: UploadFile = File(...),
    uploader: str = Form(...),
    case_id: str = Form(...),
    db: Session = Depends(get_db)
):
    contents = await file.read()
    temp_path = f"./temp_{file.filename}"
    with open(temp_path, "wb") as f:
        f.write(contents)

    # Upload to IPFS
    with open(temp_path, "rb") as f:
        response = requests.post(IPFS_API, files={"file": f})
    os.remove(temp_path)

    ipfs_data = response.json()
    cid = ipfs_data["Hash"]

    metadata = f"{file.filename}{uploader}{cid}"
    metadata_hash = hashlib.sha256(metadata.encode()).hexdigest()

    # Store in database
    record = Evidence(
        case_id=case_id,
        file_name=file.filename,
        uploader=uploader,
        cid=cid,
        metadata_hash=metadata_hash
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    return {"cid": cid, "metadata_hash": metadata_hash, "case_id": case_id}
