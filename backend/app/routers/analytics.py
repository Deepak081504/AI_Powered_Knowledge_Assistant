from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.core.database import get_db
from app.core.security import get_current_user

from app.models.user import User
from app.models.document import Document
from app.models.conversation import Conversation

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get("/")
def get_analytics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    total_documents = db.query(Document).filter(
        Document.user_id == current_user.id
    ).count()

    total_questions = db.query(Conversation).filter(
        Conversation.user_id == current_user.id
    ).count()

    recent_conversations = db.query(
        Conversation
    ).filter(
        Conversation.user_id == current_user.id
    ).order_by(
        Conversation.created_at.desc()
    ).limit(5).all()

    most_active_users = db.query(
        User.username,
        func.count(Conversation.id).label("question_count")
    ).join(
        Conversation,
        User.id == Conversation.user_id
    ).group_by(
        User.username
    ).order_by(
        func.count(Conversation.id).desc()
    ).limit(5).all()

    return {
        "total_documents": total_documents,
        "total_questions": total_questions,
        "recent_conversations": recent_conversations,
        "most_active_users": [
            {
                "username": user.username,
                "question_count": user.question_count
            }
            for user in most_active_users
        ]
    }