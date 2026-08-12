import pytest
from backend.core.security import hash_password, verify_password
from backend.core.jwt import create_access_token, create_refresh_token, decode_token
from backend.core.encryption import encrypt_pii, decrypt_pii, mask_pii


def test_password_hashing():
    raw_password = "SecretPassword123!"
    hashed = hash_password(raw_password)
    assert hashed != raw_password
    assert verify_password(raw_password, hashed) is True
    assert verify_password("WrongPassword", hashed) is False


def test_jwt_tokens():
    user_id = "test-user-123"
    access_token = create_access_token(user_id)
    refresh_token = create_refresh_token(user_id)

    payload_access = decode_token(access_token)
    assert payload_access.get("sub") == user_id
    assert payload_access.get("type") == "access"

    payload_refresh = decode_token(refresh_token)
    assert payload_refresh.get("sub") == user_id
    assert payload_refresh.get("type") == "refresh"


def test_pii_encryption_and_masking():
    passport_num = "A12345678"
    encrypted = encrypt_pii(passport_num)
    assert encrypted != passport_num
    
    decrypted = decrypt_pii(encrypted)
    assert decrypted == passport_num

    masked = mask_pii(passport_num, visible_chars=4)
    assert masked == "*****5678"
