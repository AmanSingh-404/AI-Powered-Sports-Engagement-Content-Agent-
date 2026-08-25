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