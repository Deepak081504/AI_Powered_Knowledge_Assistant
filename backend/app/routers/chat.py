from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user

from app.models.user import User
from app.models.conversation import Conversation

from app.schemas.chat import ChatRequest

from app.services.embedding_service import (
    create_query_embedding
)

from app.services.vector_store import (
    search_chunks
)

from app.services.ai_service import (
    generate_answer
)

router = APIRouter(
    prefix="/chat",
    tags=["Chat"]
)


@router.post("/ask")
def ask_question(
    request: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    query_embedding = create_query_embedding(
        request.question
    )

    results = search_chunks(
        query_embedding
    )

    documents = results.get(
        "documents",
        []
    )

    if not documents:
        raise HTTPException(
            status_code=404,
            detail="No relevant documents found"
        )

    context = "\n".join(
        documents[0]
    )

    answer = generate_answer(
        context,
        request.question
    )

    conversation = Conversation(
        user_id=current_user.id,
        question=request.question,
        answer=answer
    )

    db.add(conversation)
    db.commit()
    db.refresh(conversation)

    return {
        "question": request.question,
        "answer": answer,
        "sources": [
            "Uploaded Documents"
        ]
    }


@router.get("/history")
def get_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    conversations = db.query(
        Conversation
    ).filter(
        Conversation.user_id ==
        current_user.id
    ).order_by(
        Conversation.created_at.desc()
    ).all()

    return conversations


@router.get("/history/{conversation_id}")
def get_conversation(
    conversation_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    conversation = db.query(
        Conversation
    ).filter(
        Conversation.id == conversation_id,
        Conversation.user_id == current_user.id
    ).first()

    if not conversation:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found"
        )

    return conversation