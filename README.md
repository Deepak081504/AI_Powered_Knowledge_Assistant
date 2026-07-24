# AI-Powered Knowledge Assistant

## Overview

AI-Powered Knowledge Assistant is a web-based application that allows users to upload documents and interact with them using Artificial Intelligence.

Users can upload documents (PDF, DOCX, TXT) and ask questions related to the uploaded content. The system processes the documents, retrieves relevant information using vector search, and generates AI-based answers with proper context.

The application supports multiple users with secure authentication, document management, conversation history, and analytics dashboard.

---

# Features

## Document Management

- Upload documents:
  - PDF
  - DOCX
  - TXT

- View uploaded documents
- Delete documents
- Store document metadata
- Process document content for AI retrieval


## AI Question Answering

Users can ask questions like:

- What is the leave policy?
- What is the notice period?
- Summarize the onboarding process.

The AI generates answers based only on the uploaded documents.

If the required information is not available, the system returns an appropriate response.


## Search & Retrieval System

The application uses a Retrieval Augmented Generation (RAG) approach.

Workflow:

1. User uploads a document
2. Document text is extracted
3. Text is split into smaller chunks
4. Embeddings are generated
5. Data is stored in vector database
6. User question is converted into embeddings
7. Relevant document sections are retrieved
8. Context is sent to AI model
9. AI generates the final response


Technologies used:

- ChromaDB / FAISS
- Embedding Models
- Gemini AI


## Conversation History

The system stores:

- User questions
- AI responses
- Timestamp

Users can view their previous conversations.


## Authentication & Security

Implemented:

- User Registration
- User Login
- JWT Authentication
- Password Hashing

Each user can access only their own:

- Documents
- Conversations


## Analytics Dashboard

Dashboard provides:

- Total uploaded documents
- Total questions asked
- Recent conversations
- User activity information


---


---

# Tech Stack

## Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- JWT Authentication
- Uvicorn


## Database

- PostgreSQL


## AI Integration

- Gemini AI
- Embedding Model
- Vector Database


## Frontend

- React
- Vite
- Tailwind CSS
- Axios


---

# REST API Documentation

## Authentication APIs

### Register User


