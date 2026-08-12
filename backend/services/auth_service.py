from sqlalchemy.ext.asyncio import AsyncSession
from backend.repositories.user_repository import UserRepository
from backend.models.user import User, UserPreferences
from backend.schemas.auth import UserRegister, UserLogin, TokenResponse
from backend.core.security import hash_password, verify_password
from backend.core.jwt import create_access_token, create_refresh_token, decode_token
from backend.core.exceptions import UnauthorizedException, ReflectException


class AuthService:
    def __init__(self, session: AsyncSession):
        self.user_repo = UserRepository(session)
        self.session = session

    async def register_user(self, data: UserRegister) -> User:
        existing = await self.user_repo.get_by_email(data.email)
        if existing:
            raise ReflectException("User with this email already exists.")
        
        user = User(
            email=data.email,
            hashed_password=hash_password(data.password),
            full_name=data.full_name
        )
        user = await self.user_repo.create(user)
        
        # Create default user preferences
        prefs = UserPreferences(user_id=user.id)
        self.session.add(prefs)
        await self.session.flush()
        
        return user

    async def login_user(self, data: UserLogin) -> TokenResponse:
        user = await self.user_repo.get_by_email(data.email)
        if not user or not user.hashed_password:
            raise UnauthorizedException("Invalid email or password.")
        if not verify_password(data.password, user.hashed_password):
            raise UnauthorizedException("Invalid email or password.")
            
        access_token = create_access_token(user.id)
        refresh_token = create_refresh_token(user.id)
        return TokenResponse(access_token=access_token, refresh_token=refresh_token)

    async def refresh_tokens(self, refresh_token: str) -> TokenResponse:
        payload = decode_token(refresh_token)
        if not payload or payload.get("type") != "refresh":
            raise UnauthorizedException("Invalid or expired refresh token.")
        
        user_id = payload.get("sub")
        user = await self.user_repo.get_by_id(user_id)
        if not user or not user.is_active:
            raise UnauthorizedException("User inactive or not found.")
            
        new_access = create_access_token(user.id)
        new_refresh = create_refresh_token(user.id)
        return TokenResponse(access_token=new_access, refresh_token=new_refresh)
