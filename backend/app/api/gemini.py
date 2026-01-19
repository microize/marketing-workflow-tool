from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from app.services.gemini_service import GeminiService

router = APIRouter()
service = GeminiService()

class GeminiRequest(BaseModel):
    prompt: str
    system_instruction: Optional[str] = None

class GeminiResponse(BaseModel):
    text: str

@router.post("/gemini-text", response_model=GeminiResponse)
def generate_text(request: GeminiRequest):
    result = service.generate_copy(request.prompt, request.system_instruction)
    return GeminiResponse(text=result)
