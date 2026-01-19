from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import os
from app.services.openai_service import OpenAIService
from app.services.gemini_service import GeminiService

router = APIRouter()

class GenerateRequest(BaseModel):
    prompt: str
    size: Optional[str] = "1024x1024"
    quality: Optional[str] = "standard"
    style: Optional[str] = "vivid"
    model: str = "dall-e-3"  # dall-e-3, gemini-nanobanana

class GenerateResponse(BaseModel):
    image_url: str
    revised_prompt: Optional[str] = None

@router.post("/generate", response_model=GenerateResponse)
def generate_image(request: GenerateRequest):
    """
    Generate an image using DALL-E 3 or Gemini/NanoBanana
    """
    print("=" * 50)
    print("IMAGE GENERATION REQUEST RECEIVED")
    print(f"Prompt: {request.prompt}")
    print(f"Model: {request.model}")
    print(f"Size: {request.size}")
    print("=" * 50)
    try:
        if request.model == "gemini-nanobanana":
            # Gemini/Imagen Service Logic
            # Placeholder for Gemini Image Generation
            image_url = "https://storage.googleapis.com/gweb-uniblog-publish-prod/original_images/image1_hH9B4gs.jpg" 
            revised_prompt = f"Gemini NanoBanana generated: {request.prompt}"
            return GenerateResponse(image_url=image_url, revised_prompt=revised_prompt)
        else:
            # DALL-E 3 Logic
            api_key = os.getenv("OPENAI_API_KEY")
            if not api_key:
                raise HTTPException(status_code=500, detail="OpenAI API key not configured")
            
            service = OpenAIService(api_key)
            result = service.generate_image(
                prompt=request.prompt,
                size=request.size,
                quality=request.quality,
                style=request.style
            )
            return GenerateResponse(**result)
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


class GenerateCopyRequest(BaseModel):
    product: str
    goal: str
    context: Optional[dict] = {}
    framework: Optional[str] = 'none'
    length_preset: Optional[str] = 'short'
    audience: Optional[dict] = {}
    model: str = "openai" # openai, gemini

class GenerateCopyResponse(BaseModel):
    copy: str

@router.post("/generate-copy", response_model=GenerateCopyResponse)
def generate_copy(request: GenerateCopyRequest):
    """
    Generate marketing copy using GPT-4 or Gemini
    """
    try:
        if request.model == "gemini":
            api_key = os.getenv("GOOGLE_API_KEY")
            if not api_key:
                 raise HTTPException(status_code=500, detail="Google API key not configured")
                 
            service = GeminiService(api_key)
            full_prompt = f"Product: {request.product}\nGoal: {request.goal}\nFramework: {request.framework}\nAudience: {request.audience}"
            copy = service.generate_copy(full_prompt, system_instruction="You are a marketing expert.")
            return GenerateCopyResponse(copy=copy)
        
        else:
            api_key = os.getenv("OPENAI_API_KEY")
            if not api_key:
                raise HTTPException(status_code=500, detail="OpenAI API key not configured")
            
            service = OpenAIService(api_key)
            copy = service.generate_copy(
                product=request.product,
                goal=request.goal,
                context=request.context,
                framework=request.framework,
                length_preset=request.length_preset,
                audience=request.audience
            )
            return GenerateCopyResponse(copy=copy)
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
