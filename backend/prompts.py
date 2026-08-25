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