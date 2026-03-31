# AI Multi-Model Chat Aggregator 🚀

A production-ready web application built with **FastAPI**, **LangChain**, and **LangGraph** to compare responses from multiple Large Language Models (LLMs) in parallel.

## 🛠 Tech Stack
- **Backend**: FastAPI (Async), LangChain, LangGraph, Ollama, Groq API, Python-dotenv.
- **Frontend**: Vanilla HTML / CSS / JavaScript, Bootstrap 5 (Responsive Layout).

## 📁 Project Structure
```text
backend/
  main.py              # FastAPI server & entry point
  routes/              # API Route definitions
  services/            # Wrappers for LLaMA, Gemma, and Groq
  graph/               # LangGraph flow orchestrating model calls
  schemas/             # Pydantic models (Request/Response)
  utils/               # Helper utilities
  requirements.txt     # Backend dependencies
  .env                 # Environment variables (API Keys)
frontend/
  index.html           # Main UI
  style.css            # Premium dark themes & glassmorphism
  script.js            # Independent loading & async logic
```

## 🚀 Setup Instructions

### 1. Prerequisite: Install Ollama Models
Ensure you have [Ollama](https://ollama.com/) installed and running on your local machine.
Pull the required models:
```bash
ollama pull llama3.2
ollama pull gemma3
```

### 2. Configure Environment Variables
1. Navigate to the `backend/` directory.
2. Create a `.env` file (copying from `.env.example`).
3. Add your **Groq API Key**:
```env
GROQ_API_KEY=your_groq_api_key_here
OLLAMA_BASE_URL=http://localhost:11434
```

### 3. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 4. Start the FastAPI Server
```bash
python main.py
# Backend running at http://localhost:8000
```

### 5. Launch the Frontend
Simply open `frontend/index.html` in any modern web browser.
Alternatively, use a Live Server (VS Code Extension) for the best local development experience.

## ✨ Features
- **Parallel Processing**: Requests models concurrently using `asyncio.gather` and LangGraph's state management.
- **Independent Loading**: Each model panel has its own spinner and error state.
- **Premium Design**: Sleek dark mode with glassmorphism components and ultra-responsive layout.
- **Fault Tolerance**: Failure in one model does not disrupt the entire request or other model responses.

---
Built by Antigravity (Senior AI Full-Stack Engineer)
