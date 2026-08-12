from typing import List
from fastapi import APIRouter, Depends
from backend.schemas.flight import FlightSearchRequest, NormalizedFlight, HotelSearchRequest, NormalizedHotel
from backend.providers.flights.amadeus_provider import AmadeusFlightProvider
from backend.providers.hotels.booking_com_provider import BookingComHotelProvider

router = APIRouter(prefix="/search", tags=["Search"])


@router.post("/flights", response_model=List[NormalizedFlight])
async def search_flights(request: FlightSearchRequest):
    provider = AmadeusFlightProvider()
    return await provider.search(request)


@router.post("/hotels", response_model=List[NormalizedHotel])
async def search_hotels(request: HotelSearchRequest):
    provider = BookingComHotelProvider()
    return await provider.search(request)
