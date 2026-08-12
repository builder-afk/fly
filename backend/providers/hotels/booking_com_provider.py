import uuid
from typing import List, Dict, Any
from backend.schemas.flight import HotelSearchRequest, NormalizedHotel
from backend.providers.hotels.base import BaseHotelProvider


class BookingComHotelProvider(BaseHotelProvider):
    @property
    def provider_name(self) -> str:
        return "BookingCom"

    async def search(self, request: HotelSearchRequest) -> List[NormalizedHotel]:
        nights = max(1, (request.check_out - request.check_in).days)
        
        results = [
            NormalizedHotel(
                id=f"BKG-{uuid.uuid4().hex[:8]}",
                hotel_name="Park Hyatt Tokyo",
                location=request.location,
                star_rating=5.0,
                review_score=9.4,
                price_per_night=320.0,
                total_price=320.0 * nights,
                currency="USD",
                room_type="Deluxe King Room",
                score=0.95
            ),
            NormalizedHotel(
                id=f"BKG-{uuid.uuid4().hex[:8]}",
                hotel_name="The Ritz-Carlton Tokyo",
                location=request.location,
                star_rating=5.0,
                review_score=9.2,
                price_per_night=410.0,
                total_price=410.0 * nights,
                currency="USD",
                room_type="Executive Suite",
                score=0.89
            ),
            NormalizedHotel(
                id=f"BKG-{uuid.uuid4().hex[:8]}",
                hotel_name="Shinjuku Prince Hotel",
                location=request.location,
                star_rating=4.0,
                review_score=8.6,
                price_per_night=140.0,
                total_price=140.0 * nights,
                currency="USD",
                room_type="Standard Double Room",
                score=0.82
            )
        ]
        return results

    async def price(self, hotel_id: str) -> float:
        return 320.0

    async def availability(self, hotel_id: str) -> bool:
        return True

    async def book(self, hotel_id: str, guest_details: Dict[str, Any]) -> Dict[str, Any]:
        return {
            "status": "confirmed",
            "booking_reference": f"BKG-RES-{uuid.uuid4().hex[:6].upper()}",
            "confirmation_code": f"HTL-{uuid.uuid4().hex[:6].upper()}",
            "provider": self.provider_name
        }

    async def cancel(self, booking_reference: str) -> bool:
        return True
