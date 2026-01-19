from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from app.api import generate, saliency, gemini, video

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="Marketing Workflow API", version="1.0.0")

# CORS configuration for Electron frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(generate.router, prefix="/api", tags=["generation"])
app.include_router(saliency.router, prefix="/api", tags=["saliency"])
app.include_router(gemini.router, prefix="/api", tags=["gemini"])
app.include_router(video.router, prefix="/api", tags=["video"])

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "marketing-workflow-api"}

