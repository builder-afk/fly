from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict


class BookingCreateRequest(BaseModel):
    trip_id: str
    itinerary_id: str
    payment_method_id: Optional[str] = None


class BookingResponse(BaseModel):
    id: str
    trip_id: str
    user_id: str
    booking_reference: str
    status: str
    total_amount: float
    currency: str
    provider: str
    confirmation_code: Optional[str] = None
    booking_pdf_url: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ApprovalRequestResponse(BaseModel):
    id: str
    trip_id: str
    itinerary_id: str
    status: str
    total_amount: float
    proposal_summary: str
    expires_at: datetime
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ApprovalDecisionRequest(BaseModel):
    approved: bool
    comments: Optional[str] = None
