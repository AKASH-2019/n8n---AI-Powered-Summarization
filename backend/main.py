from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, AnyUrl
import httpx
from typing import Any

WEBHOOK_URL = "http://localhost:5678/webhook/ai-summarization"


class SummarizeRequest(BaseModel):
    email: str
    article_url: AnyUrl
    session_id: str


app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins (for development)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/ai-summarization")
async def ai_summarization(req: SummarizeRequest) -> Any:
    """Receive `email`, `article_url`, `session_id` and forward to the webhook.

    Returns the proxied webhook response (status and JSON/text preview).
    """
    payload = {
        "email": req.email,
        "article_url": str(req.article_url),
        "session_id": req.session_id,
    }
    print(f"Received request: {payload}")
    try:
        async with httpx.AsyncClient(timeout=20.0) as client:
            resp = await client.post(WEBHOOK_URL, json=payload)
            status = resp.status_code
            # try to parse JSON, otherwise include text (truncated)
            try:
                data = resp.json()
            except Exception:
                data = {"text": resp.text[:2000]}
            return {"proxied_status": status, "webhook_response": data}
    except httpx.RequestError as e:
        raise HTTPException(status_code=502, detail=f"error contacting webhook: {e}")

