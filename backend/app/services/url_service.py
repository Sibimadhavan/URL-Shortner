from datetime import datetime, timedelta, timezone
from typing import Optional
from app.database.mongodb import url_collection
from app.database.redis import get_redis_client
from app.utils.code_generator import generate_short_code, check_short_code_exists
from app.utils.validators import is_valid_url, is_already_shortened_url
from urllib.parse import urlparse

IST = timezone(timedelta(hours=5, minutes=30))


async def create_short_url(original_url: str, base_url: str = "http://localhost:8000",
                          expiration_hours: int = 24, code_length: int = 5) -> Optional[dict]:
    if not is_valid_url(original_url):
        return None

    if is_already_shortened_url(original_url, urlparse(base_url).hostname):
        return None

    max_attempts = 10
    for attempt in range(max_attempts):
        short_code = generate_short_code(code_length)
        redis_client = await get_redis_client()
        exists = await check_short_code_exists(short_code, url_collection, redis_client)
        if not exists:
            break
    else:
        return None

    now = datetime.now(IST)
    expires_at = now + timedelta(hours=expiration_hours)

    url_doc = {
        "original_url": original_url,
        "short_code": short_code,
        "created_at": now,
        "expires_at": expires_at,
        "click_count": 0,
        "is_active": True
    }

    await url_collection.insert_one(url_doc)

    await redis_client.hset("url_mappings", short_code, original_url)
    await redis_client.expire("url_mappings", int(timedelta(hours=expiration_hours).total_seconds()))
    await redis_client.set(f"clicks:{short_code}", 0)
    await redis_client.expire(f"clicks:{short_code}", int(timedelta(hours=expiration_hours).total_seconds()))

    return {
        "short_code": short_code,
        "short_url": f"{base_url}/{short_code}",
        "original_url": original_url,
        "created_at": now,
        "expires_at": expires_at
    }
