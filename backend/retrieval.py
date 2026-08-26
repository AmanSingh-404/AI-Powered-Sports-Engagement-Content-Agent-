import os
from dotenv import load_dotenv
from tavily import TavilyClient
import chromadb

_used_facts = set()

load_dotenv()

tavily_client = TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))
chroma_client = chromadb.PersistentClient(path="./chroma_db")
chroma_collection = chroma_client.get_or_create_collection(name="stable_sports_facts")

# Keywords that signal we need FRESH/recent info -> route to web search
FRESH_KEYWORDS = [
    "latest", "recent", "current", "today", "this week", "this month",
    "this year", "2026", "2025", "transfer", "injury", "score", "result",
    "yesterday", "upcoming", "next match", "standings", "table"
]


def needs_fresh_search(query: str) -> bool:
    query_lower = query.lower()
    return any(keyword in query_lower for keyword in FRESH_KEYWORDS)


def retrieve_context(query: str, sport: str = None, max_results: int = 3, force_web_search: bool = False):
    """
    Routes a query to either Tavily (fresh) or ChromaDB (stable).
    Returns a dict with the retrieved text and which source was used.
    """
    if force_web_search or needs_fresh_search(query):
        search_query = f"{sport} {query}" if sport else query
        response = tavily_client.search(search_query, max_results=max_results)
        context_chunks = [r["content"] for r in response["results"] if "content" in r]
        return {
            "source": "web_search",
            "context": context_chunks,
            "query_used": search_query
        }
    else:
        # Pull a larger pool of semantically relevant facts, filtered by sport via
        # ChromaDB metadata, then prefer facts not yet used this session for variety.
        pool_size = min(15, chroma_collection.count())
        where_filter = {"sport": sport} if sport else None
        results = chroma_collection.query(
            query_texts=[query],
            n_results=pool_size,
            where=where_filter
        )
        all_docs = results["documents"][0] if results["documents"] else []

        import random
        unused_docs = [d for d in all_docs if d not in _used_facts]
        pool = unused_docs if unused_docs else all_docs  # fall back to reuse only if we've exhausted everything

        context_chunks = random.sample(pool, min(max_results, len(pool))) if pool else []
        for chunk in context_chunks:
            _used_facts.add(chunk)
        return {
            "source": "vector_db",
            "context": context_chunks,
            "query_used": query
        }