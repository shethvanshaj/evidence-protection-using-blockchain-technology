from sqlalchemy import Column, Integer, String, DateTime, func
from database import Base

class Evidence(Base):
    __tablename__ = "evidence"

    id = Column(Integer, primary_key=True, index=True)
    case_id = Column(String, index=True)
    file_name = Column(String)
    uploader = Column(String)
    cid = Column(String, unique=True)
    metadata_hash = Column(String)
    uploaded_at = Column(DateTime(timezone=True), server_default=func.now())
