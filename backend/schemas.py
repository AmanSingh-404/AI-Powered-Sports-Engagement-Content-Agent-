from pydantic import BaseModel, Field
from typing import Literal


class MCQItem(BaseModel):
    content_type: Literal["mcq"] = "mcq"
    sport: str
    difficulty: Literal["Easy", "Medium", "Hard"]
    question: str
    options: list[str] = Field(min_length=4, max_length=4)
    correct_answer: str
    explanation: str

class TrueFalseItem(BaseModel):
    content_type: Literal["true_false"] = "true_false"
    sport: str
    difficulty: Literal["Easy", "Medium", "Hard"]
    statement: str
    correct_answer: bool
    explanation: str


class ThisOrThatItem(BaseModel):
    content_type: Literal["this_or_that"] = "this_or_that"
    sport: str
    prompt: str
    options: list[str] = Field(min_length=2, max_length=2)
    is_opinion_based: Literal[True] = True


class FillInBlankItem(BaseModel):
    content_type: Literal["fill_blank"] = "fill_blank"
    sport: str
    difficulty: Literal["Easy", "Medium", "Hard"]
    sentence: str
    options: list[str] = Field(min_length=4, max_length=4)
    correct_answer: str
    explanation: str


class GuessNumberItem(BaseModel):
    content_type: Literal["guess_number"] = "guess_number"
    sport: str
    difficulty: Literal["Easy", "Medium", "Hard"]
    question: str
    target_number: float
    tolerance: float
    explanation: str

from typing import Union

GeneratedItem = Union[MCQItem, TrueFalseItem, ThisOrThatItem, FillInBlankItem, GuessNumberItem]


class BatchGenerateRequest(BaseModel):
    sport: str
    difficulty: Literal["Easy", "Medium", "Hard"] = "Medium"
    content_types: list[Literal["mcq", "true_false", "this_or_that", "fill_blank", "guess_number"]]
    batch_size: int = Field(default=5, ge=4, le=5)


class BatchGenerateResponse(BaseModel):
    items: list[dict]  # each dict matches one of the 5 schemas above
    sources_used: list[str]