import os
import json
from dotenv import load_dotenv
from groq import Groq
from retrieval import retrieve_context
from prompts import (
    MCQ_PROMPT_TEMPLATE,
    TRUE_FALSE_PROMPT_TEMPLATE,
    THIS_OR_THAT_PROMPT_TEMPLATE,
    FILL_BLANK_PROMPT_TEMPLATE,
    GUESS_NUMBER_PROMPT_TEMPLATE,
    DIFFICULTY_GUIDANCE,
)

load_dotenv()
groq_client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def generate_mcq(sport: str, difficulty: str, trending: bool = False):
    # Step A: retrieve context
    query = f"interesting facts and records about {sport}"
    retrieval_result = retrieve_context(query, sport=sport, force_web_search=trending)
    context_text = "\n".join(retrieval_result["context"][:2])  # keep it short

    # Step B: build the prompt
    prompt = MCQ_PROMPT_TEMPLATE.format(
        sport=sport,
        difficulty=difficulty,
        difficulty_guidance=DIFFICULTY_GUIDANCE.get(difficulty, ""),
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

def generate_true_false(sport: str, difficulty: str, trending: bool = False):
    query = f"interesting facts and records about {sport}"
    retrieval_result = retrieve_context(query, sport=sport, force_web_search=trending)
    context_text = "\n".join(retrieval_result["context"][:2])

    prompt = TRUE_FALSE_PROMPT_TEMPLATE.format(
        sport=sport,
        difficulty=difficulty,
        difficulty_guidance=DIFFICULTY_GUIDANCE.get(difficulty, ""),
        context=context_text
    )

    response = groq_client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7
    )

    raw_output = response.choices[0].message.content
    parsed = json.loads(raw_output)

    return {
        "content_type": "true_false",
        "sport": sport,
        "difficulty": difficulty,
        "statement": parsed["statement"],
        "correct_answer": parsed["correct_answer"],
        "explanation": parsed["explanation"],
        "source": retrieval_result["source"]
    }

def generate_this_or_that(sport: str, trending: bool = False):
    query = f"popular players and rivalries in {sport}"
    retrieval_result = retrieve_context(query, sport=sport, force_web_search=trending)
    context_text = "\n".join(retrieval_result["context"][:2])

    prompt = THIS_OR_THAT_PROMPT_TEMPLATE.format(
        sport=sport,
        context=context_text
    )

    response = groq_client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.9  # higher creativity since it's opinion-based
    )

    raw_output = response.choices[0].message.content
    parsed = json.loads(raw_output)

    return {
        "content_type": "this_or_that",
        "sport": sport,
        "prompt": parsed["prompt"],
        "options": parsed["options"],
        "is_opinion_based": True,
        "source": retrieval_result["source"]
    }

def generate_fill_blank(sport: str, difficulty: str, trending: bool = False):
    query = f"interesting facts and records about {sport}"
    retrieval_result = retrieve_context(query, sport=sport, force_web_search=trending)
    context_text = "\n".join(retrieval_result["context"][:2])

    prompt = FILL_BLANK_PROMPT_TEMPLATE.format(
        sport=sport,
        difficulty=difficulty,
        difficulty_guidance=DIFFICULTY_GUIDANCE.get(difficulty, ""),
        context=context_text
    )

    response = groq_client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7
    )

    raw_output = response.choices[0].message.content
    parsed = json.loads(raw_output)

    return {
        "content_type": "fill_blank",
        "sport": sport,
        "difficulty": difficulty,
        "sentence": parsed["sentence"],
        "options": parsed["options"],
        "correct_answer": parsed["correct_answer"],
        "explanation": parsed["explanation"],
        "source": retrieval_result["source"]
    }


def generate_guess_number(sport: str, difficulty: str, trending: bool = False):
    query = f"notable statistics and records about {sport}"
    retrieval_result = retrieve_context(query, sport=sport, force_web_search=trending)
    context_text = "\n".join(retrieval_result["context"][:2])

    prompt = GUESS_NUMBER_PROMPT_TEMPLATE.format(
        sport=sport,
        difficulty=difficulty,
        difficulty_guidance=DIFFICULTY_GUIDANCE.get(difficulty, ""),
        context=context_text
    )

    response = groq_client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7
    )

    raw_output = response.choices[0].message.content
    parsed = json.loads(raw_output)

    return {
        "content_type": "guess_number",
        "sport": sport,
        "difficulty": difficulty,
        "question": parsed["question"],
        "target_number": parsed["target_number"],
        "tolerance": parsed["tolerance"],
        "explanation": parsed["explanation"],
        "source": retrieval_result["source"]
    }