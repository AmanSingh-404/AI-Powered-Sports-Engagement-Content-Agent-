import chromadb

client = chromadb.PersistentClient(path="./chroma_db")

collection = client.get_or_create_collection(name="stable_sports_facts")

sample_facts = [
    {
        "id": "fact_1",
        "text": "Sachin Tendulkar holds the record for most international centuries in cricket history, with 100 centuries across Tests and ODIs.",
        "sport": "Cricket"
    },
    {
        "id": "fact_2",
        "text": "Cristiano Ronaldo is the all-time top scorer in football history across club and international competitions.",
        "sport": "Football"
    },
    {
        "id": "fact_3",
        "text": "Roger Federer, Rafael Nadal, and Novak Djokovic each held the men's tennis Grand Slam singles title record at different points, with Djokovic reaching 24 as of 2023.",
        "sport": "Tennis"
    },
    {
        "id": "fact_4",
        "text": "The Grand Slam tournaments in tennis are the Australian Open, French Open, Wimbledon, and US Open.",
        "sport": "Tennis"
    },
    {
        "id": "fact_5",
        "text": "A standard football match consists of two 45-minute halves, totaling 90 minutes of regulation play.",
        "sport": "Football"
    }
]

collection.add(
    documents=[f["text"] for f in sample_facts],
    metadatas=[{"sport": f["sport"]} for f in sample_facts],
    ids=[f["id"] for f in sample_facts]
)

print(f"Seeded {len(sample_facts)} facts into ChromaDB collection 'stable_sports_facts'")
print("Collection count:", collection.count())