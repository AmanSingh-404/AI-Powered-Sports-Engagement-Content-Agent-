import chromadb


def seed_database():
    client = chromadb.PersistentClient(path="./chroma_db")

    # Delete existing collection if present, so re-seeding gives a clean slate
    try:
        client.delete_collection(name="stable_sports_facts")
    except Exception:
        pass

    collection = client.get_or_create_collection(name="stable_sports_facts")

    sample_facts = [
        # Cricket
        {"id": "cric_1", "text": "Sachin Tendulkar holds the record for most international centuries in cricket history, with 100 centuries across Tests and ODIs.", "sport": "Cricket"},
        {"id": "cric_2", "text": "Muttiah Muralitharan holds the record for most wickets in Test cricket history, with 800 wickets.", "sport": "Cricket"},
        {"id": "cric_3", "text": "The Indian Premier League (IPL) is the most-watched Twenty20 cricket league in the world, founded in 2007.", "sport": "Cricket"},
        {"id": "cric_4", "text": "India won the ICC Cricket World Cup in 1983, 2011, and were runners-up in several other editions.", "sport": "Cricket"},
        {"id": "cric_5", "text": "A standard cricket pitch is 22 yards (about 20.12 meters) long between the two sets of stumps.", "sport": "Cricket"},
        {"id": "cric_6", "text": "Brian Lara holds the record for the highest individual score in Test cricket, scoring 400 not out against England in 2004.", "sport": "Cricket"},
        # Football
        {"id": "foot_1", "text": "Cristiano Ronaldo is the all-time top scorer in football history across club and international competitions.", "sport": "Football"},
        {"id": "foot_2", "text": "A standard football match consists of two 45-minute halves, totaling 90 minutes of regulation play.", "sport": "Football"},
        {"id": "foot_3", "text": "The FIFA World Cup is held every four years and is the most prestigious tournament in international football.", "sport": "Football"},
        {"id": "foot_4", "text": "Lionel Messi has won the Ballon d'Or a record eight times as of 2023.", "sport": "Football"},
        {"id": "foot_5", "text": "A football team consists of 11 players on the field, including one goalkeeper.", "sport": "Football"},
        {"id": "foot_6", "text": "Brazil has won the FIFA World Cup a record five times: 1958, 1962, 1970, 1994, and 2002.", "sport": "Football"},
        # Tennis
        {"id": "ten_1", "text": "Roger Federer, Rafael Nadal, and Novak Djokovic each held the men's tennis Grand Slam singles title record at different points, with Djokovic reaching 24 as of 2023.", "sport": "Tennis"},
        {"id": "ten_2", "text": "The Grand Slam tournaments in tennis are the Australian Open, French Open, Wimbledon, and US Open.", "sport": "Tennis"},
        {"id": "ten_3", "text": "Wimbledon is the oldest tennis tournament in the world, first held in 1877, and is the only Grand Slam played on grass.", "sport": "Tennis"},
        {"id": "ten_4", "text": "Serena Williams holds 23 Grand Slam singles titles, the most in the Open Era.", "sport": "Tennis"},
        {"id": "ten_5", "text": "A standard tennis match is decided by winning the majority of sets, typically best of three or best of five for men's Grand Slam matches.", "sport": "Tennis"},
        # Badminton
        {"id": "bad_1", "text": "Badminton matches are played as best of three games, with each game played to 21 points.", "sport": "Badminton"},
        {"id": "bad_2", "text": "China has historically dominated Olympic badminton, winning the most gold medals of any nation in the sport.", "sport": "Badminton"},
        {"id": "bad_3", "text": "PV Sindhu became the first Indian woman to win an Olympic silver medal in badminton, at the 2016 Rio Olympics.", "sport": "Badminton"},
        # Basketball
        {"id": "bas_1", "text": "Kareem Abdul-Jabbar was the NBA's all-time leading scorer until LeBron James surpassed his record in 2023.", "sport": "Basketball"},
        {"id": "bas_2", "text": "A standard NBA basketball game consists of four 12-minute quarters.", "sport": "Basketball"},
        {"id": "bas_3", "text": "The Boston Celtics and Los Angeles Lakers have won the most NBA championships, with 17 titles each as of 2023.", "sport": "Basketball"},
        {"id": "bas_4", "text": "A basketball hoop is set at a standard height of 10 feet (3.05 meters) above the court.", "sport": "Basketball"},
    ]

    collection.add(
        documents=[f["text"] for f in sample_facts],
        metadatas=[{"sport": f["sport"]} for f in sample_facts],
        ids=[f["id"] for f in sample_facts]
    )

    print(f"Seeded {len(sample_facts)} facts into ChromaDB collection 'stable_sports_facts'")
    print("Collection count:", collection.count())


if __name__ == "__main__":
    seed_database()