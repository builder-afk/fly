from typing import Optional
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload
from backend.repositories.base import BaseRepository
from backend.models.user import User


class UserRepository(BaseRepository[User]):
    def __init__(self, session):
        super().__init__(User, session)

    async def get_by_email(self, email: str) -> Optional[User]:
        result = await self.session.execute(
            select(User)
            .options(
                selectinload(User.preferences),
                selectinload(User.travelers)
            )
            .filter(User.email == email)
        )
        return result.scalars().first()

    async def get_by_google_sub(self, google_sub: str) -> Optional[User]:
        result = await self.session.execute(
            select(User).filter(User.google_sub == google_sub)
        )
        return result.scalars().first()
