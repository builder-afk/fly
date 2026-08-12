from abc import ABC, abstractmethod
from typing import List, Dict, Any
from backend.schemas.flight import HotelSearchRequest, NormalizedHotel


class BaseHotelProvider(ABC):
    @property
    @abstractmethod
    def provider_name(self) -> str:
        pass

    @abstractmethod
    async def search(self, request: HotelSearchRequest) -> List[NormalizedHotel]:
        """Search hotels across provider API and return normalized schema"""
        pass

    @abstractmethod
    async def price(self, hotel_id: str) -> float:
        """Fetch updated nightly price for hotel room"""
        pass

    @abstractmethod
    async def availability(self, hotel_id: str) -> bool:
        """Check live room availability"""
        pass

    @abstractmethod
    async def book(self, hotel_id: str, guest_details: Dict[str, Any]) -> Dict[str, Any]:
        """Execute hotel reservation with provider"""
        pass

    @abstractmethod
    async def cancel(self, booking_reference: str) -> bool:
        """Cancel hotel reservation"""
        pass
