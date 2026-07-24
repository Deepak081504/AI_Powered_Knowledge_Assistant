from fastapi import FastAPI

from app.core.database import Base, engine

from fastapi.middleware.cors import CORSMiddleware

from app.models.user import User
from app.models.document import Document
from app.models.conversation import Conversation

from app.services.ai_service import generate_summary

from app.routers.auth import router as auth_router
from app.routers.documents import router as document_router
from app.routers.chat import router as chat_router
from app.routers.analytics import router as analytics_router
from app.routers.summary import router as summary_router
from app.routers.chat import (
    router as chat_router
)

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Knowledge Assistant"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(document_router)
app.include_router(chat_router)
app.include_router(chat_router)
app.include_router(analytics_router)
app.include_router(summary_router)

@app.get("/")
def root():
    return {
        "message": "API Running"
    }