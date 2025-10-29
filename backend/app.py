from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from auth import router as auth_router
from records import router as records_router  # ✅ import router
from upload import router as upload_router  # new file or router


app = FastAPI(title="Evidence Protection System API")

# --- CORS ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Include routers ---
app.include_router(auth_router)
app.include_router(records_router)  # ✅ include here
app.include_router(upload_router)