from pydantic import BaseModel
from typing import List, Dict, Optional

class ChatRequest(BaseModel):
    prompt: str
    models: List[str]  # e.g., ["llama", "gemma", "groq"]

class ChatResponse(BaseModel):
    responses: Dict[str, str]
    errors: Dict[str, Optional[str]]
