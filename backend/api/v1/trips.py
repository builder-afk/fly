from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from backend.core.database import get_db
from backend.api.deps import get_current_user
from backend.models.user import User
from backend.schemas.trip import TripCreateRequest, TripResponse
from backend.services.trip_service import TripService
from backend.repositories.trip_repository import TripRepository

router = APIRouter(prefix="/trips", tags=["Trips"])


@router.post("/", response_model=TripResponse, status_code=status.HTTP_201_CREATED)
async def create_and_plan_trip(
    data: TripCreateRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    service = TripService(db)
    return await service.create_and_plan_trip(current_user.id, data)


@router.get("/", response_model=List[TripResponse])
async def list_my_trips(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    repo = TripRepository(db)
    return await repo.get_user_trips(current_user.id)


@router.get("/{trip_id}", response_model=TripResponse)
async def get_trip_detail(
    trip_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    repo = TripRepository(db)
    trip = await repo.get_trip_with_details(trip_id)
    if not trip or trip.user_id != current_user.id:
        from backend.core.exceptions import NotFoundException
        raise NotFoundException("Trip not found.")
    return trip
