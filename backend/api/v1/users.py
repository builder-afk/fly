from fastapi import APIRouter, Depends
from backend.api.deps import get_current_user
from backend.models.user import User
from backend.schemas.user import UserProfileResponse

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/me", response_model=UserProfileResponse)
async def get_my_profile(current_user: User = Depends(get_current_user)):
    return current_user
