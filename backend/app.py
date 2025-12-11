from contextlib import asynccontextmanager
from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from sqlmodel import select
import os, shutil
from fastapi.middleware.cors import CORSMiddleware
from database import init_db, get_session
from models import Document


# ---- Lifespan (Startup) ----
@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()   # create tables once
    yield       # everything runs after startup


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ---- Uploads Folder ----
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# ---- Upload File ----
@app.post("/documents/upload")
async def upload_file(
    file: UploadFile = File(...),
    session: Session = Depends(get_session)
):
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=400, detail="Only PDF allowed")
    
    existing = session.query(Document).filter(Document.filename == file.filename).first()
    if existing:
        raise HTTPException(status_code=400, detail="Document already exists")


    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    document = Document(
        filename=file.filename,
        filepath=file_path,
        filesize=os.path.getsize(file_path),
    )
    
    session.add(document)
    session.commit()
    session.refresh(document)

    return {"message": "Uploaded", "id": document.id}


# ---- List Files ----
@app.get("/documents")
def list_files(session: Session = Depends(get_session)):
    docs = session.exec(select(Document)).all()
    return docs


# ---- Download File ----
@app.get("/documents/{doc_id}")
def download_file(doc_id: int, session: Session = Depends(get_session)):
    doc = session.get(Document, doc_id)
    if not doc:
        raise HTTPException(status_code=404, detail="File not found")
    return FileResponse(path=doc.filepath, filename=doc.filename)


# ---- Delete File ----
@app.delete("/documents/{doc_id}")
def delete_file(doc_id: int, session: Session = Depends(get_session)):
    doc = session.get(Document, doc_id)
    if not doc:
        raise HTTPException(status_code=404, detail="File not found")

    if os.path.exists(doc.filepath):
        os.remove(doc.filepath)

    session.delete(doc)
    session.commit()

    return {"message": "Deleted"}
