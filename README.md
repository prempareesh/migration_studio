# KRIPYAA XML Migration Studio

A production-ready SaaS application for migrating and managing complex XML configuration sets utilizing AI agents, Retrieval Augmented Generation (RAG) strategies, and Model Context Protocols (MCP).

## Architecture
The application is structured into four main isolated layers following a monorepo convention:

1. **`frontend/`**: The presentation layer. Built with Next.js 14 and Tailwind CSS, it offers a sophisticated visual IDE interface modeled for complex migrations.
2. **`backend/`**: The system APIs and endpoints. Built with FastAPI via the `uvicorn` webserver.
3. **`ai-agent/`**: Python module abstracting away all model invocations and XSD validation loop logic into a self-contained execution package.
4. **`shared/`**: Contains shared configurations and data models.

## Setup Steps
1. Navigate to the project root directory.
2. Setup the Next.js Client:
   ```bash
   cd frontend
   npm install
   ```
3. Setup the Python System:
   ```bash
   cd ./backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```
4. Configure ENV:
   Copy `.env.example` to `.env` in both the root and `frontend/` directory and populate your variable options.

## Run Instructions (Local)

**Terminal 1:**
```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

**Terminal 2:**
```bash
cd frontend
npm run dev
```

## Run Instructions (Docker)
Ensure Docker is installed, then build and mount the service stack:
```bash
docker-compose up --build
```
