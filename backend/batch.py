import random
from generation import (
    generate_mcq,
    generate_true_false,
    generate_this_or_that,
    generate_fill_blank,
    generate_guess_number,
)

# Simple in-memory diversity tracker: remembers recently generated question texts
# so we can avoid immediate repeats. Resets when the server restarts.
_recent_questions = set()


def _get_question_text(item: dict) -> str:
    """Extract the 'question-like' text from any item type, for dedup tracking."""
    return item.get("question") or item.get("statement") or item.get("prompt") or item.get("sentence") or ""


def _generate_one(content_type: str, sport: str, difficulty: str, max_retries: int = 2, trending: bool = False):
    generators = {
        "mcq": lambda: generate_mcq(sport, difficulty, trending=trending),
        "true_false": lambda: generate_true_false(sport, difficulty, trending=trending),
        "this_or_that": lambda: generate_this_or_that(sport, trending=trending),
        "fill_blank": lambda: generate_fill_blank(sport, difficulty, trending=trending),
        "guess_number": lambda: generate_guess_number(sport, difficulty, trending=trending),
    }

    if content_type not in generators:
        raise ValueError(f"Unknown content_type: {content_type}")

    for attempt in range(max_retries + 1):
        item = generators[content_type]()
        question_text = _get_question_text(item)
        if question_text not in _recent_questions:
            _recent_questions.add(question_text)
            return item
        # if it's a repeat, loop and try again (up to max_retries)

    # If still a repeat after retries, return it anyway rather than fail the batch
    _recent_questions.add(question_text)
    return item


def generate_batch(sport: str, difficulty: str, content_types: list[str], batch_size: int = 5, trending: bool = False):
    """
    Generates a batch of items. If content_types has multiple types, mixes them
    randomly across the batch. If it has one type, repeats that type.
    """
    items = []
    sources_used = set()

    for i in range(batch_size):
        content_type = random.choice(content_types)
        item = _generate_one(content_type, sport, difficulty, trending=trending)
        sources_used.add(item["source"])
        items.append(item)

    return {
        "items": items,
        "sources_used": list(sources_used)
    }