from datetime import datetime, date
from typing import Optional, List
from pydantic import BaseModel, ConfigDict


class FlightSearchRequest(BaseModel):
    origin: str
    destination: str
    departure_date: date
    return_date: Optional[date] = None
    passengers: int = 1
    max_price: Optional[float] = None
    max_layovers: Optional[int] = None


class NormalizedFlight(BaseModel):
    id: str
    airline: str
    flight_number: str
    origin: str
    destination: str
    departure_time: datetime
    arrival_time: datetime
    price: float
    currency: str = "USD"
    layovers: int = 0
    duration_minutes: int = 0
    refund_policy: str = "non-refundable"
    score: Optional[float] = 0.0

    model_config = ConfigDict(from_attributes=True)


class HotelSearchRequest(BaseModel):
    location: str
    check_in: date
    check_out: date
    guests: int = 1
    min_rating: Optional[float] = None
    max_price_per_night: Optional[float] = None


class NormalizedHotel(BaseModel):
    id: str
    hotel_name: str
    location: str
    star_rating: float
    review_score: float
    price_per_night: float
    total_price: float
    currency: str = "USD"
    room_type: str = "Standard Room"
    score: Optional[float] = 0.0

    model_config = ConfigDict(from_attributes=True)
