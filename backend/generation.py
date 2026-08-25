import os
import json
from dotenv import load_dotenv
from groq import Groq
from retrieval import retrieve_context
from prompts import MCQ_PROMPT_TEMPLATE

load_dotenv()
groq_client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def generate_mcq(sport: str, difficulty: str):
    # Step A: retrieve context
    query = f"interesting facts and records about {sport}"
    retrieval_result = retrieve_context(query, sport=sport)
    context_text = "\n".join(retrieval_result["context"][:2])  # keep it short

    # Step B: build the prompt
    prompt = MCQ_PROMPT_TEMPLATE.format(
        sport=sport,
        difficulty=difficulty,
        context=context_text
    )

    # Step C: call Groq
    response = groq_client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7
    )

    raw_output = response.choices[0].message.content

    # Step D: parse JSON out of the response
    parsed = json.loads(raw_output)

    return {
        "content_type": "mcq",
        "sport": sport,
        "difficulty": difficulty,
        "question": parsed["question"],
        "options": parsed["options"],
        "correct_answer": parsed["correct_answer"],
        "explanation": parsed["explanation"],
        "source": retrieval_result["source"]
    }