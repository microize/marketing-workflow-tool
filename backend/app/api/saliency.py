from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.saliency_service import SaliencyService

router = APIRouter()

class SaliencyRequest(BaseModel):
    image_url: str

class SaliencyResponse(BaseModel):
    heatmap_url: str

@router.post("/saliency", response_model=SaliencyResponse)
def generate_saliency(request: SaliencyRequest):
    """
    Generate a visual saliency heatmap for the given image URL.
    Uses local Spectral Residual algorithm.
    """
    try:
        service = SaliencyService()
        heatmap_data_uri = service.generate_saliency_map(request.image_url)
        return SaliencyResponse(heatmap_url=heatmap_data_uri)
    except Exception as e:
        print(f"Saliency Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
