Quick start

Install dependencies and run the FastAPI app (serves port 5678):

```bash
pip install -r backend/requirements.txt
uvicorn backend.main:app --host 0.0.0.0 --port 5679
```
ß
Endpoint: `POST /webhook/ai-summarization`

Expected JSON body:

```json
{
  "email": "user@example.com",
  "article_url": "https://example.com/article",
  "session_id": "id_123"
}
```

The handler immediately returns an acknowledgement JSON and fetches a preview
of the article in the background, saving it to `backend/fetch_<session_id>.html`.
