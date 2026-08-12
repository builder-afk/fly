from datetime import datetime, date
from typing import Optional, List
from pydantic import BaseModel, EmailStr, ConfigDict


class UserPreferencesSchema(BaseModel):
    seat_preference: str = "window"
    meal_preference: str = "standard"
    max_layover_hours: int = 4
    preferred_airlines: List[str] = []
    preferred_hotel_chains: List[str] = []
    budget_tier: str = "moderate"

    model_config = ConfigDict(from_attributes=True)


class PassportSchema(BaseModel):
    issuing_country: str
    nationality: str
    expiration_date: date
    passport_number_masked: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class TravelerProfileSchema(BaseModel):
    id: Optional[str] = None
    first_name: str
    last_name: str
    date_of_birth: Optional[date] = None
    gender: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    is_primary: bool = False
    passport: Optional[PassportSchema] = None

    model_config = ConfigDict(from_attributes=True)


class UserProfileResponse(BaseModel):
    id: str
    email: EmailStr
    full_name: Optional[str] = None
    is_active: bool
    is_superuser: bool
    created_at: datetime
    preferences: Optional[UserPreferencesSchema] = None
    travelers: List[TravelerProfileSchema] = []

    model_config = ConfigDict(from_attributes=True)
