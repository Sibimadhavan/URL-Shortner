import random
import string
from typing import Optional


def generate_short_code(length: int = 5) -> str:
    """
    Generate a random alphanumeric string of specified length
    """
    characters = string.ascii_letters + string.digits
    return ''.join(random.choice(characters) for _ in range(length))


async def check_short_code_exists(short_code: str, mongodb_conn, redis_conn) -> bool:
    """
    Check if a short code exists in either Redis or MongoDB
    """
    # First check in Redis (faster)
    redis_client = await redis_conn
    exists_in_redis = await redis_client.hexists("url_mappings", short_code)

    if exists_in_redis:
        return True

    # Then check in MongoDB
    existing_url = await mongodb_conn.find_one({"short_code": short_code})
    return existing_url is not None