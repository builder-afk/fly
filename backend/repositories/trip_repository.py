from typing import List, Optional
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload
from backend.repositories.base import BaseRepository
from backend.models.trip import Trip, Itinerary


class TripRepository(BaseRepository[Trip]):
    def __init__(self, session):
        super().__init__(Trip, session)

    async def get_user_trips(self, user_id: str, limit: int = 50) -> List[Trip]:
        result = await self.session.execute(
            select(Trip)
            .options(selectinload(Trip.itineraries))
            .filter(Trip.user_id == user_id)
            .order_by(Trip.created_at.desc())
            .limit(limit)
        )
        return list(result.scalars().all())

    async def get_trip_with_details(self, trip_id: str) -> Optional[Trip]:
        result = await self.session.execute(
            select(Trip)
            .options(
                selectinload(Trip.itineraries),
                selectinload(Trip.bookings),
                selectinload(Trip.approval_requests)
            )
            .filter(Trip.id == trip_id)
        )
        return result.scalars().first()


class ItineraryRepository(BaseRepository[Itinerary]):
    def __init__(self, session):
        super().__init__(Itinerary, session)

    async def get_by_trip_id(self, trip_id: str) -> List[Itinerary]:
        result = await self.session.execute(
            select(Itinerary)
            .filter(Itinerary.trip_id == trip_id)
            .order_by(Itinerary.score.desc())
        )
        return list(result.scalars().all())
