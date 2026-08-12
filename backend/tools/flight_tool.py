from datetime import date
from typing import Optional, List
from pydantic import BaseModel, Field
from backend.tools.base import BaseMCPTool
from backend.providers.flights.amadeus_provider import AmadeusFlightProvider
from backend.schemas.flight import FlightSearchRequest


class FlightToolInput(BaseModel):
    origin: str = Field(..., description="Origin airport IATA code or city")
    destination: str = Field(..., description="Destination airport IATA code or city")
    departure_date: str = Field(..., description="Departure date in YYYY-MM-DD format")
    return_date: Optional[str] = Field(None, description="Return date in YYYY-MM-DD format if roundtrip")
    passengers: int = Field(1, description="Number of passengers")


class FlightSearchTool(BaseMCPTool):
    name = "flight_search"
    description = "Search for flights using origin, destination, and dates across global airlines."
    input_schema = FlightToolInput
    timeout_seconds = 15.0

    async def _execute(self, args: FlightToolInput):
        provider = AmadeusFlightProvider()
        dep_date = date.fromisoformat(args.departure_date)
        ret_date = date.fromisoformat(args.return_date) if args.return_date else None
        
        request = FlightSearchRequest(
            origin=args.origin,
            destination=args.destination,
            departure_date=dep_date,
            return_date=ret_date,
            passengers=args.passengers
        )
        flights = await provider.search(request)
        return [f.model_dump(mode="json") for f in flights]
