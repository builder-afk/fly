from typing import Any, Dict, Optional
from fastapi import HTTPException, status


class ReflectException(Exception):
    """Base exception for Reflect domain errors"""
    def __init__(self, message: str, details: Optional[Dict[str, Any]] = None):
        super().__init__(message)
        self.message = message
        self.details = details or {}


class NotFoundException(ReflectException):
    pass


class UnauthorizedException(ReflectException):
    pass


class ForbiddenException(ReflectException):
    pass


class BookingFailedException(ReflectException):
    pass


class ProviderException(ReflectException):
    pass


class AgentExecutionException(ReflectException):
    pass


def raise_http_exception(status_code: int, detail: str):
    raise HTTPException(status_code=status_code, detail=detail)
