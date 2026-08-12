import uuid
from datetime import datetime, timezone, date
from typing import List, Optional
from sqlalchemy import String, Boolean, DateTime, Date, ForeignKey, Text, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.core.database import Base


class TravelerProfile(Base):
    __tablename__ = "traveler_profiles"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id: Mapped[str] = mapped_column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    first_name: Mapped[str] = mapped_column(String(100), nullable=False)
    last_name: Mapped[str] = mapped_column(String(100), nullable=False)
    date_of_birth: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    gender: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    phone: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)
    email: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    is_primary: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    user: Mapped["User"] = relationship("User", back_populates="travelers")
    passport: Mapped[Optional["PassportInfo"]] = relationship("PassportInfo", back_populates="traveler", uselist=False, cascade="all, delete-orphan")
    loyalty_programs: Mapped[List["LoyaltyProgram"]] = relationship("LoyaltyProgram", back_populates="traveler", cascade="all, delete-orphan")


class PassportInfo(Base):
    __tablename__ = "passports"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    traveler_profile_id: Mapped[str] = mapped_column(String(36), ForeignKey("traveler_profiles.id", ondelete="CASCADE"), unique=True, nullable=False)
    passport_number_encrypted: Mapped[str] = mapped_column(Text, nullable=False)
    issuing_country: Mapped[str] = mapped_column(String(100), nullable=False)
    nationality: Mapped[str] = mapped_column(String(100), nullable=False)
    expiration_date: Mapped[date] = mapped_column(Date, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    traveler: Mapped["TravelerProfile"] = relationship("TravelerProfile", back_populates="passport")


class LoyaltyProgram(Base):
    __tablename__ = "loyalty_programs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    traveler_profile_id: Mapped[str] = mapped_column(String(36), ForeignKey("traveler_profiles.id", ondelete="CASCADE"), nullable=False)
    program_type: Mapped[str] = mapped_column(String(50), nullable=False)  # airline, hotel
    program_name: Mapped[str] = mapped_column(String(100), nullable=False)
    account_number_encrypted: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    traveler: Mapped["TravelerProfile"] = relationship("TravelerProfile", back_populates="loyalty_programs")
