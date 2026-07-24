import os
from dotenv import load_dotenv
from google import genai

# Load .env
load_dotenv()

# Read API Key
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env")

# Create Client
client = genai.Client(api_key=GEMINI_API_KEY)


def generate_answer(context, question):

    prompt = f"""
You are an AI Knowledge Assistant.

Answer ONLY from the provided context.

Context:
{context}

Question:
{question}

If the answer is not available,
reply exactly:

Information not found in uploaded documents.
"""

    try:

        response = client.models.generate_content(
            model="gemini-flash-latest",
            contents=prompt,
        )

        return response.text

    except Exception as e:

        return f"AI Error: {str(e)}"


def generate_summary(text):

    prompt = f"""
Summarize the following document in a clear and concise way.

Document:
{text}
"""

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
        )

        return response.text

    except Exception as e:

        return f"AI Error: {str(e)}"