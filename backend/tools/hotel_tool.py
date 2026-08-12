from datetime import date
from typing import Optional
from pydantic import BaseModel, Field
from backend.tools.base import BaseMCPTool
from backend.providers.hotels.booking_com_provider import BookingComHotelProvider
from backend.schemas.flight import HotelSearchRequest


class HotelToolInput(BaseModel):
    location: str = Field(..., description="City or landmark name")
    check_in: str = Field(..., description="Check-in date in YYYY-MM-DD format")
    check_out: str = Field(..., description="Check-out date in YYYY-MM-DD format")
    guests: int = Field(1, description="Number of guests")


class HotelSearchTool(BaseMCPTool):
    name = "hotel_search"
    description = "Search for hotels and accommodation with star ratings, pricing, and availability."
    input_schema = HotelToolInput
    timeout_seconds = 15.0

    async def _execute(self, args: HotelToolInput):
        provider = BookingComHotelProvider()
        c_in = date.fromisoformat(args.check_in)
        c_out = date.fromisoformat(args.check_out)
        
        request = HotelSearchRequest(
            location=args.location,
            check_in=c_in,
            check_out=c_out,
            guests=args.guests
        )
        hotels = await provider.search(request)
        return [h.model_dump(mode="json") for h in hotels]
