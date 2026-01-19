# Backend Setup Guide

## Quick Start

The backend server is now running on **http://localhost:8000**

## Required: OpenAI API Key

To enable AI image generation, create a `.env` file in the `backend` folder:

```bash
cd backend
copy .env.example .env
```

Then edit `.env` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-your-actual-key-here
```

The server will auto-reload when you save the file.

## Testing the Integration

1. **Verify backend is running:**
   - Open http://localhost:8000/api/health in your browser
   - You should see: `{"status":"healthy","service":"marketing-workflow-api"}`

2. **Test image generation:**
   - In the app, create a workflow:
     - Text Prompt → AI Generator → Image Output
   - Enter a prompt like "A futuristic city"
   - Click **▶ Run**
   - The generated image should appear in the Image Output node

## Troubleshooting

- **"No module named uvicorn"**: Run `pip install -r requirements.txt` from the backend folder
- **"Unable to connect"**: Make sure the backend server is running
- **"Invalid API key"**: Check your `.env` file has the correct OpenAI API key
- **CORS errors**: The backend is already configured to allow requests from the frontend

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/generate` - Generate images with DALL-E 3
  - Body: `{"prompt": "...", "size": "1024x1024"}`
  - Returns: `{"image_url": "..."}`
