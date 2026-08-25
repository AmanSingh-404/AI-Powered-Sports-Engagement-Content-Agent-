MCQ_PROMPT_TEMPLATE = """You are a sports content generator for Instagram. Generate ONE multiple-choice question.

Sport: {sport}
Difficulty: {difficulty}

Use ONLY the following retrieved context to ensure factual accuracy. Do not invent facts not supported by this context:
---
{context}
---

Return ONLY valid JSON in this exact format, nothing else:
{{
  "question": "...",
  "options": ["...", "...", "...", "..."],
  "correct_answer": "...",
  "explanation": "..."
}}

Rules:
- Exactly 4 options, only one of which is correct
- correct_answer must exactly match one of the options
- Keep the question and explanation grounded strictly in the provided context
- Make it engaging and Instagram-friendly in tone
"""


TRUE_FALSE_PROMPT_TEMPLATE = """You are a sports content generator for Instagram. Generate ONE true/false statement.

Sport: {sport}
Difficulty: {difficulty}

Use ONLY the following retrieved context to ensure factual accuracy. Do not invent facts not supported by this context:
---
{context}
---

Return ONLY valid JSON in this exact format, nothing else:
{{
  "statement": "...",
  "correct_answer": true,
  "explanation": "..."
}}

Rules:
- correct_answer must be a JSON boolean (true or false), not a string
- Mix it up — sometimes write a true statement, sometimes a false one, so the answer isn't always "true"
- Keep the statement and explanation grounded strictly in the provided context
- Make it engaging and Instagram-friendly in tone
"""


THIS_OR_THAT_PROMPT_TEMPLATE = """You are a sports content generator for Instagram. Generate ONE "this-or-that" opinion poll — a fun debate-style question with NO objectively correct answer.

Sport: {sport}

Use the following context for inspiration only (players, teams, styles relevant to this sport) — this is NOT meant to be fact-checked, it's for engagement:
---
{context}
---

Return ONLY valid JSON in this exact format, nothing else:
{{
  "prompt": "...",
  "options": ["...", "..."]
}}

Rules:
- Exactly 2 options
- This must be a genuine matter of opinion (e.g. comparing two players/styles/teams) — not a factual question
- Make it fun, debate-sparking, and Instagram-friendly in tone
"""

FILL_BLANK_PROMPT_TEMPLATE = """You are a sports content generator for Instagram. Generate ONE fill-in-the-blank question.

Sport: {sport}
Difficulty: {difficulty}

Use ONLY the following retrieved context to ensure factual accuracy. Do not invent facts not supported by this context:
---
{context}
---

Return ONLY valid JSON in this exact format, nothing else:
{{
  "sentence": "... ____ ...",
  "options": ["...", "...", "...", "..."],
  "correct_answer": "...",
  "explanation": "..."
}}

Rules:
- The sentence MUST contain a blank shown as "____"
- Exactly 4 options, only one of which correctly fills the blank
- correct_answer must exactly match one of the options
- Keep the sentence and explanation grounded strictly in the provided context
- Make it engaging and Instagram-friendly in tone
"""