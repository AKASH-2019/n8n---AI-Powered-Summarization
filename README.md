# 🚀 AI-Powered Article Summarization Pipeline (n8n + Groq)

An automated AI-based article summarization system built using n8n workflow automation, Firecrawl content extraction, and a Groq-powered Large Language Model (LLM).

This system receives an article URL via webhook, extracts clean content, generates structured summaries and insights using AI, stores results in Google Sheets, and emails the output to the user.

### Project description: https://www.loom.com/share/d9ce57b805574f278b1ce81227b5e1ed
### Project output: https://www.loom.com/share/a69ad0f147d04977bf7941da2e26e73b

### 📌 Features

✅ Webhook-based API trigger

✅ Automatic article content extraction

✅ AI-powered summarization & insight generation

✅ Google Sheets logging

✅ Automated email delivery

✅ Modular, scalable workflow architecture

### 🏗️ System Architecture
* Client (POST Request)
        ↓
* Webhook (n8n)
        ↓
* Firecrawl API (Content Extraction)
        ↓
* Validation & Retry Logic
        ↓
* Groq LLM (Summarization + Insights)
        ↓
* Data Formatting (JS Node)
        ↓
* Google Sheets (Storage)
        ↓
* Gmail Node (Send Email)

![Framework Imagwe](https://github.com/AKASH-2019/n8n---AI-Powered-Summarization/blob/master/n8n-ai-content-summarization.png)

### 📥 API Endpoint
POST /ai-summarization
* Request Body
{
  "email": "user@example.com",
  "article_url": "https://example.com/article",
  "session_id": "id_123"
}

Example cURL
* curl -X POST \
  'http://0.0.0.0:5679/ai-summarization' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
  "email": "user@example.com",
  "article_url": "https://example.com/article",
  "session_id": "id_123"
}'

## ⚙️ Workflow Steps (End-to-End)
### 1️⃣ Webhook Trigger

Accepts POST request

Extracts:

email

article_url

session_id

### 2️⃣ Content Extraction (Firecrawl)

Sends URL to Firecrawl API

Extracts clean, readable article text

Removes HTML noise and ads

### 3️⃣ Validation Layer

Checks if extraction succeeded

Uses IF node

Retry logic with Wait node if needed

### 4️⃣ AI Processing (Groq LLM)

Sends cleaned content to Groq-based LLM

Uses structured prompt engineering

Generates:

Concise summary

Key insights

Uses low temperature for consistency

### 5️⃣ Data Formatting

JavaScript node structures output

Combines:

Email

Session ID

Summary

Insights

Timestamp

### 6️⃣ Storage (Google Sheets)

Appends or updates row

Stores:

Email

Article URL

Summary

Insights

Date

### 7️⃣ Email Notification

Sends formatted summary to user

Includes structured output in email body

## 🔹 Backend Integration (FastAPI)

This project includes a FastAPI backend that acts as an API layer between the frontend and the n8n webhook.

### 📌 Why FastAPI?

Provides structured REST API

Adds request validation

Secures n8n webhook (not exposed directly)

Enables authentication & middleware

Makes the system production-ready

## 🔹 Frontend Integration (React)

A simple React frontend allows users to submit article URLs and receive summarized results via email.

### 📌 Features

User input form

Email + Article URL submission

Loading indicator

Success & error message handling

Connects to FastAPI backend

## 🛠️ Tech Stack

n8n – Workflow automation

Firecrawl API – Content extraction

Groq LLM – AI summarization

Google Sheets API – Data persistence

Gmail API – Email automation

JavaScript (n8n Code Node) – Data formatting

FastAPI
