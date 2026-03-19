from fastapi import APIRouter, UploadFile, File, Form, HTTPException
import os
import shutil
from app.services.migration_service import perform_migration

router = APIRouter()
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/migrate")
async def process_migration(
    old_xml: UploadFile = File(...),
    old_xsd: UploadFile = File(...),
    new_xsd: UploadFile = File(...),
    changelog: UploadFile = File(...),
    release_notes: UploadFile = File(...)
):
    files = {
        "old_xml": old_xml,
        "old_xsd": old_xsd,
        "new_xsd": new_xsd,
        "changelog": changelog,
        "release_notes": release_notes
    }
    
    saved_paths = {}
    for key, f in files.items():
        if f and f.filename:
            path = os.path.join(UPLOAD_DIR, f.filename)
            with open(path, "wb") as buffer:
                shutil.copyfileobj(f.file, buffer)
            saved_paths[key] = path

    try:
        result = perform_migration(saved_paths)
        return {"status": "Migration completed", "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
