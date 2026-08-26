from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from batch import generate_batch, _generate_one
from seed_chroma import seed_database

app = FastAPI()


@app.on_event("startup")
def startup_seed():
    seed_database()

# Allow the React frontend (running on a different port) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://*.vercel.app",
    ],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"status": "ok", "message": "StapuBox Sports Agent backend is alive"}


@app.post("/generate-batch")
def generate_batch_endpoint(sport: str, difficulty: str, content_types: list[str], batch_size: int = 5, trending: bool = False):
    try:
        result = generate_batch(sport, difficulty, content_types, batch_size, trending=trending)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/regenerate-item")
def regenerate_item_endpoint(content_type: str, sport: str, difficulty: str = "Medium"):
    try:
        item = _generate_one(content_type, sport, difficulty)
        return item
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))