from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user

from app.models.user import User
from app.models.document import Document

from app.services.ai_service import generate_summary

router = APIRouter(
    prefix="/summary",
    tags=["Summary"]
)


@router.get("/{document_id}")
def summarize_document(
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

    summary = generate_summary(
        document.content
    )

    return {
        "document_id": document.id,
        "summary": summary
    }