from datetime import date
from typing import Optional, List
from sqlalchemy.ext.asyncio import AsyncSession
from backend.repositories.trip_repository import TripRepository, ItineraryRepository
from backend.models.trip import Trip, Itinerary
from backend.schemas.trip import TripCreateRequest
from backend.agents.coordinator import coordinator
from backend.agents.state import AgentState


class TripService:
    def __init__(self, session: AsyncSession):
        self.trip_repo = TripRepository(session)
        self.itinerary_repo = ItineraryRepository(session)

    async def create_and_plan_trip(self, user_id: str, request: TripCreateRequest) -> Trip:
        # Default prompt parsing fallback
        prompt_text = request.prompt or f"Trip to {request.destination or 'Tokyo'}"
        title = request.title or (f"Trip to {request.destination}" if request.destination else "Autonomous Trip")
        
        trip = Trip(
            user_id=user_id,
            title=title,
            origin=request.origin or "SFO",
            destination=request.destination or "TYO",
            start_date=request.start_date or date(2026, 9, 15),
            end_date=request.end_date or date(2026, 9, 22),
            budget_limit=request.budget_limit or 2500.0,
            status="planning",
            raw_prompt=prompt_text
        )
        trip = await self.trip_repo.create(trip)

        # Initialize AgentState for Autonomous AI Agent Network
        initial_state = AgentState(
            trip_id=trip.id,
            user_id=user_id,
            user_prompt=prompt_text,
            origin=trip.origin,
            destination=trip.destination,
            start_date=str(trip.start_date),
            end_date=str(trip.end_date),
            budget_limit=trip.budget_limit
        )

        # Execute Autonomous Agent Coordinator
        final_state = await coordinator.execute_trip_planning(initial_state)

        # Save generated itineraries
        for itin_data in final_state.proposed_itineraries:
            itinerary = Itinerary(
                trip_id=trip.id,
                score=itin_data.get("score", 0.8),
                total_cost=itin_data.get("total_cost", 0.0),
                currency=itin_data.get("currency", "USD"),
                summary_reasoning=itin_data.get("reasoning", ""),
                flight_details=itin_data.get("flight", {}),
                hotel_details=itin_data.get("hotel", {}),
                daily_schedule=itin_data.get("daily_schedule", [])
            )
            await self.itinerary_repo.create(itinerary)

        # Update trip status
        await self.trip_repo.update(trip, {"status": "awaiting_approval"})
        return await self.trip_repo.get_trip_with_details(trip.id)
