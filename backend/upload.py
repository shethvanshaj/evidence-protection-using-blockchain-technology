from fastapi import APIRouter, File, UploadFile, HTTPException
import shutil, os, uuid
from ipfs_toolkit import IPFSClient

router = APIRouter()
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Connect to the local IPFS node
client = IPFSClient()  # Defaults to 127.0.0.1:5001

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    file_location = os.path.join(UPLOAD_FOLDER, f"{uuid.uuid4()}_{file.filename}")
    try:
        # Save file locally
        with open(file_location, "wb") as f:
            shutil.copyfileobj(file.file, f)

        # Upload to IPFS
        res = client.add(file_location)
        ipfs_hash = res["Hash"]

        return {
            "filename": file.filename,
            "ipfs_hash": ipfs_hash,
            "ipfs_link": f"https://ipfs.io/ipfs/{ipfs_hash}",
            "message": "Upload successful"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")
    finally:
        # Clean up local file
        if os.path.exists(file_location):
            os.remove(file_location)
