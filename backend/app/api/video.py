from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from app.services.video_service import VideoService

router = APIRouter()
service = VideoService()

class VideoRequest(BaseModel):
    prompt: str
    model: str = "sora"  # sora, veo
    duration: int = 5
    aspect_ratio: str = "16:9"
    image: Optional[str] = None

class VideoResponse(BaseModel):
    video_url: str
    status: str
    model: str

@router.post("/generate-video", response_model=VideoResponse)
def generate_video(request: VideoRequest):
    result = service.generate_video(request.prompt, request.model, request.duration, request.aspect_ratio, request.image)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return VideoResponse(**result)
