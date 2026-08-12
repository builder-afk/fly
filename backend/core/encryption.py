import base64
import os
from cryptography.fernet import Fernet
from backend.config.settings import settings


def _get_fernet_key() -> bytes:
    key = settings.ENCRYPTION_KEY
    if not key or len(key) < 32 or "gAAAAABl" in key:
        raw_bytes = (settings.SECRET_KEY * 4)[:32].encode("utf-8")
        return base64.urlsafe_b64encode(raw_bytes)
    return key.encode("utf-8") if isinstance(key, str) else key


def encrypt_pii(data: str) -> str:
    if not data:
        return ""
    f = Fernet(_get_fernet_key())
    return f.encrypt(data.encode("utf-8")).decode("utf-8")


def decrypt_pii(encrypted_data: str) -> str:
    if not encrypted_data:
        return ""
    try:
        f = Fernet(_get_fernet_key())
        return f.decrypt(encrypted_data.encode("utf-8")).decode("utf-8")
    except Exception:
        return "[ENCRYPTED_DATA_DECRYPTION_FAILED]"


def mask_pii(data: str, visible_chars: int = 4) -> str:
    if not data:
        return ""
    if len(data) <= visible_chars:
        return "*" * len(data)
    return "*" * (len(data) - visible_chars) + data[-visible_chars:]
