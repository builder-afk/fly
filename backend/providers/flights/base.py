from abc import ABC, abstractmethod
from typing import List, Dict, Any
from backend.schemas.flight import FlightSearchRequest, NormalizedFlight


class BaseFlightProvider(ABC):
    @property
    @abstractmethod
    def provider_name(self) -> str:
        pass

    @abstractmethod
    async def search(self, request: FlightSearchRequest) -> List[NormalizedFlight]:
        """Search flights across provider API and return normalized schema"""
        pass

    @abstractmethod
    async def price(self, flight_id: str) -> float:
        """Fetch current updated price for a flight offer"""
        pass

    @abstractmethod
    async def availability(self, flight_id: str) -> bool:
        """Check live seat availability"""
        pass

    @abstractmethod
    async def book(self, flight_id: str, passenger_details: Dict[str, Any]) -> Dict[str, Any]:
        """Execute flight booking with provider"""
        pass

    @abstractmethod
    async def cancel(self, booking_reference: str) -> bool:
        """Cancel flight booking with provider"""
        pass
