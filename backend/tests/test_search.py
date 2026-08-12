import pytest
from datetime import date
from backend.providers.flights.amadeus_provider import AmadeusFlightProvider
from backend.providers.hotels.booking_com_provider import BookingComHotelProvider
from backend.schemas.flight import FlightSearchRequest, HotelSearchRequest
from backend.services.decision_engine import DecisionEngine


@pytest.mark.asyncio
async def test_flight_provider_search():
    provider = AmadeusFlightProvider()
    req = FlightSearchRequest(
        origin="SFO",
        destination="TYO",
        departure_date=date(2026, 9, 15),
        return_date=date(2026, 9, 22)
    )
    flights = await provider.search(req)
    assert len(flights) > 0
    assert flights[0].origin == "SFO"
    assert flights[0].destination == "TYO"


@pytest.mark.asyncio
async def test_hotel_provider_search():
    provider = BookingComHotelProvider()
    req = HotelSearchRequest(
        location="Tokyo",
        check_in=date(2026, 9, 15),
        check_out=date(2026, 9, 22)
    )
    hotels = await provider.search(req)
    assert len(hotels) > 0
    assert hotels[0].location == "Tokyo"


def test_decision_engine():
    flight = {"airline": "ANA", "flight_number": "NH107", "price": 780.0, "layovers": 0, "refund_policy": "refundable"}
    hotel = {"hotel_name": "Park Hyatt Tokyo", "star_rating": 5.0, "review_score": 9.4, "total_price": 1280.0}
    
    score_res = DecisionEngine.score_itinerary(flight=flight, hotel=hotel, budget_limit=2500.0)
    assert score_res["score"] > 0.7
    assert score_res["total_cost"] == 2060.0
