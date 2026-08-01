from fastapi import FastAPI, UploadFile, File
import shutil
from pathlib import Path

app = FastAPI(title="Movie Recap AI API")

UPLOAD_FOLDER = Path("uploads")
UPLOAD_FOLDER.mkdir(exist_ok=True)

@app.get("/")
def home():
    return {
        "message": "Movie Recap AI Backend is running!"
    }

@app.post("/upload")
async def upload_movie(file: UploadFile = File(...)):
    file_path = UPLOAD_FOLDER / file.filename

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {
        "filename": file.filename,
        "status": "uploaded successfully"
    }