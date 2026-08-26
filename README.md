# AI-Powered Sports Engagement Content Agent

An AI agent that generates multi-format, Instagram-ready sports content — quizzes, polls, and challenges — grounded in real data through web search and a curated knowledge base.

Built for the StapuBox AI Product/Engineer Intern assignment.

## Live Demo

- **Frontend:** https://ai-powered-sports-engagement-conten.vercel.app/
- **Backend API docs:** https://sports-engagement-content-agent.onrender.com/docs

> The backend is hosted on Render's free tier, which spins down after 15 minutes of inactivity. The first request after a period of inactivity may take 30-60 seconds while the server wakes up. Subsequent requests are fast.

## Project Overview

The agent generates five types of sports content, each grounded in retrieved factual context and validated against a strict schema before being returned:

1. Multiple Choice Question (MCQ)
2. True / False
3. This-or-That Poll (opinion-based, not fact-checked)
4. Fill in the Blank
5. Guess the Number

Content can be generated individually or in batches of 4-5 items, optionally mixing types within a single batch. Any item can be regenerated on its own without regenerating the full batch.

## Architecture

### Type-specific generation

Each content type has its own dedicated prompt template (`backend/prompts.py`) and generation function (`backend/generation.py`), rather than a single generic prompt handling all five formats. This keeps each format's rules explicit — for example, the MCQ template enforces exactly four options with one correct answer, while the This-or-That template explicitly forbids a correct answer since it is opinion-based by design.

### Retrieval routing

`backend/retrieval.py` decides, per query, whether to pull context from web search (Tavily) or from a local knowledge base (ChromaDB):

- Fast-changing information (recent results, transfers, standings, or anything flagged with a "Trending Now" request) is routed to Tavily for current web search results.
- Stable, historical facts (records, tournament structure, well-established statistics) are routed to ChromaDB, which is seeded with a curated set of sports facts on every backend startup.

Retrieved facts are randomly sampled from a relevant pool (filtered by sport, via ChromaDB metadata) rather than always returning the top match, and each fact is tracked once used in a session so it is not immediately reused — this keeps generated content varied across repeated requests rather than repeating the same underlying fact reworded.

Every generated item is tagged with the source that grounded it (`web_search` or `vector_db`), and this is surfaced in both the API response and the dashboard UI.

### Schema validation

Every generated item is validated against a Pydantic schema (`backend/schemas.py`) specific to its content type before being returned to the client. This enforces, for example, that an MCQ has exactly four options and one correct answer, and that a This-or-That poll has exactly two options and no correct answer.

### Difficulty-aware generation

Each difficulty level (Easy, Medium, Hard) carries explicit guidance passed into the prompt, rather than difficulty being a label with no effect on the LLM's actual output. Hard difficulty explicitly asks for specific, detailed facts that only serious fans would know; Easy asks for widely-known, basic facts.

### Diversity and freshness

Two separate mechanisms guard against repetitive content:

- **Fact-level tracking** in `retrieval.py`, which avoids reusing the same underlying fact within a session until the relevant pool is genuinely exhausted.
- **Question-level tracking** in `batch.py`, which retries generation if the exact same phrasing is produced twice in a batch.

### Unique features (USP)

- **Copy for Instagram** — every generated item can be copied to the clipboard in a caption format ready to paste directly into an Instagram post or story.
- **Difficulty-aware complexity** — difficulty level changes what the LLM is asked to generate, not just a label attached to the output.
- **Trending Now mode** — a toggle that forces retrieval through live web search only, for content built entirely from current sports news rather than the stable knowledge base.

## Tech Stack

**Backend:** Python, FastAPI, Groq (LLM inference), Tavily (web search), ChromaDB (vector database), Pydantic (schema validation)

**Frontend:** React (Vite), Tailwind CSS, Framer Motion, React Router, lucide-react

## Local Setup

### Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\Activate.ps1

# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file inside `backend/`:

```
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
```

Run the server:

```bash
uvicorn main:app --reload --port 8001
```

The ChromaDB knowledge base is seeded automatically on startup. API docs are available at `http://127.0.0.1:8001/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The dashboard is available at `http://127.0.0.1:5173`. By default it points to the local backend; set the `VITE_API_BASE` environment variable to point it at a different backend URL.

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/generate-batch` | POST | Generates a batch of 4-5 items for a given sport, difficulty, and set of content types. Accepts an optional `trending` flag to force web-search-only retrieval. |
| `/regenerate-item` | POST | Regenerates a single item of a given content type. |

Full request/response schemas are available at the `/docs` endpoint.

## Known Limitations

- The local knowledge base is seeded with a curated set of facts covering five sports (Cricket, Football, Tennis, Badminton, Basketball). It is not exhaustive, and very high batch sizes for a single sport may eventually exhaust the pool of unused facts and begin reusing them.
- Source citation is tracked per generated item (which source grounded the item as a whole), not per individual claim within an item.
- The Render free tier does not guarantee persistent disk storage across deploys; the backend re-seeds its knowledge base from source data on every startup rather than relying on persisted storage.