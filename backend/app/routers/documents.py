from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    HTTPException
)

from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user

from app.models.document import Document
from app.models.user import User

from app.services.pdf_parser import extract_pdf_text
from app.services.docx_parser import extract_docx_text
from app.services.txt_parser import extract_txt_text

from app.services.embedding_service import (
    create_embeddings
)

from app.services.vector_store import (
    store_chunks
)

from app.utils.chunking import chunk_text

import os
import shutil

router = APIRouter(
    prefix="/documents",
    tags=["Documents"]
)

UPLOAD_DIR = "uploads"

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)


@router.post("/upload")
def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    allowed_extensions = [
        ".pdf",
        ".docx",
        ".txt"
    ]

    ext = os.path.splitext(
        file.filename
    )[1].lower()

    if ext not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, DOCX and TXT files are allowed"
        )

    file_path = os.path.join(
        UPLOAD_DIR,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )

    try:

        # Extract text
        if ext == ".pdf":
            text = extract_pdf_text(file_path)

        elif ext == ".docx":
            text = extract_docx_text(file_path)

        else:
            text = extract_txt_text(file_path)

        if not text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text found in document"
            )

        # Save document
        document = Document(
            user_id=current_user.id,
            file_name=file.filename,
            file_type=ext,
            file_path=file_path,
            content=text
        )

        db.add(document)
        db.commit()
        db.refresh(document)

        # Chunk text
        chunks = chunk_text(text)

        # Generate embeddings
        embeddings = create_embeddings(chunks)

        # Store in ChromaDB
        store_chunks(
            document.id,
            chunks,
            embeddings
            
        )

        return {
            "message": "Document uploaded successfully",
            "document_id": document.id,
            "chunks_created": len(chunks)
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Document processing failed: {str(e)}"
        )


@router.get("/")
def get_documents(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    documents = db.query(Document).filter(
        Document.user_id == current_user.id
    ).all()

    return documents


@router.get("/{document_id}")
def list_documents(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    document = db.query(Document).filter(
        Document.id == document_id,
        Document.user_id == current_user.id
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found"
        )

    return document


@router.delete("/{document_id}")
def delete_document(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    document = db.query(Document).filter(
        Document.id == document_id,
        Document.user_id == current_user.id
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found"
        )

    if os.path.exists(document.file_path):
        os.remove(document.file_path)

    db.delete(document)
    db.commit()

    return {
        "message": "Document deleted successfully"
    }