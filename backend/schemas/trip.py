from datetime import datetime, date
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, ConfigDict


class TripCreateRequest(BaseModel):
    title: Optional[str] = None
    prompt: Optional[str] = None  # e.g., "I need to reach Tokyo for a conference next month"
    origin: Optional[str] = None
    destination: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    budget_limit: Optional[float] = None


class TripResponse(BaseModel):
    id: str
    user_id: str
    title: str
    origin: str
    destination: str
    start_date: date
    end_date: date
    budget_limit: Optional[float] = None
    status: str
    raw_prompt: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ItineraryResponse(BaseModel):
    id: str
    trip_id: str
    score: float
    total_cost: float
    currency: str
    summary_reasoning: str
    flight_details: Dict[str, Any]
    hotel_details: Dict[str, Any]
    daily_schedule: List[Dict[str, Any]]
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
