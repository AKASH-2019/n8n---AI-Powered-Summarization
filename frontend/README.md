# AI Article Summarizer - Frontend (React)

A simple React frontend with basic HTML/CSS for the AI Article Summarizer.

## Installation

```bash
cd frontend
npm install
```

## Running the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Features

- **Email Input**: Enter recipient email
- **Article URL**: Paste article URL to summarize
- **Session ID**: Unique session identifier
- **Success/Error Popups**: Visual feedback for requests

## Building for Production

```bash
npm run build
```

## API Integration

The frontend connects to the backend at:
```
http://0.0.0.0:5679/ai-summarization
```

**Request format:**
```json
{
  "email": "user@example.com",
  "article_url": "https://example.com/article",
  "session_id": "id_113"
}
```

**Success response:**
```json
{
  "proxied_status": 200,
  "webhook_response": {
    "message": "Workflow was started"
  }
}
```

On success, users receive a popup saying an email with article summarization and insights will be sent.
