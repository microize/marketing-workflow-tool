# Stitch - AI Marketing Workflow Tool

A low-code visual programming tool for creating marketing workflows with AI-powered image generation.

## Quick Start

### Backend (Python + FastAPI)

1. **Set up environment variables:**
   ```bash
   cd backend
   copy .env.example .env
   # Edit .env and add your OPENAI_API_KEY
   ```

2. **Activate virtual environment and run:**
   ```bash
   cd ..
   .\venv\Scripts\Activate.ps1
   cd backend
   uvicorn app.main:app --reload --port 8000
   ```

   Backend will be available at `http://localhost:8000`

### Frontend (React + Vite)

1. **Run development server:**
   ```bash
   npm run dev
   ```

   Frontend will be available at `http://localhost:5173`

### Full Stack Development

Run both backend and frontend simultaneously in separate terminals.

## Project Structure

```
marketing-workflow-tool/
├── backend/              # Python FastAPI backend
│   ├── app/
│   │   ├── api/         # API endpoints
│   │   ├── services/    # AI provider integrations
│   │   └── main.py      # FastAPI app
│   ├── venv/            # Python virtual environment
│   └── requirements.txt
├── src/                 # React frontend
│   ├── components/      # React components
│   ├── nodes/           # Custom node types
│   ├── stores/          # Zustand state
│   └── styles/          # CSS files
├── electron/            # Electron main process
└── package.json
```

## Features

- **Visual Node Editor**: Drag-and-drop interface powered by React Flow
- **AI Image Generation**: DALL-E 3 integration with negative prompts and aspect ratio controls
- **AI Copywriting**: Persuasion LLM using frameworks (AIDA, PAS)
- **Saliency Optimization**: Heatmap generation to predict visual attention
- **Platform Validator**: Automated checks for social media specs (IG, TikTok, LinkedIn)
- **Audience Targeting**: Define personas to customize AI output
- **Workflow Management**: Save, Load, and Export workflows
- **Premium UI**: Dark mode with glassmorphism design
- **Isolated Environment**: Bundled Python venv prevents dependency conflicts

## Tech Stack

- **Frontend**: React + Vite + React Flow + Zustand
- **Backend**: Python + FastAPI + OpenAI
- **Desktop**: Electron
- **Styling**: Vanilla CSS with CSS Variables

## Development

- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## License

ISC
