import os
from typing import List
from app.database.mongodb import url_collection
from app.database.redis import get_redis_client


async def get_all_urls_statistics() -> List[dict]:
    """
    Get statistics for all URLs in the system
    """
    base_url = os.getenv("BASE_URL", "http://localhost:8000")
    urls = []
    async for doc in url_collection.find({}):
        redis_client = await get_redis_client()
        click_count_str = await redis_client.get(f"clicks:{doc['short_code']}")

        current_click_count = doc['click_count']
        if click_count_str:
            current_click_count = int(click_count_str.decode('utf-8'))

        if current_click_count != doc['click_count']:
            await url_collection.update_one(
                {"_id": doc["_id"]},
                {"$set": {"click_count": current_click_count}}
            )

        urls.append({
            "short_code": doc["short_code"],
            "short_url": f"{base_url}/{doc['short_code']}",
            "original_url": doc["original_url"],
            "click_count": current_click_count,
            "created_at": doc["created_at"],
            "expires_at": doc["expires_at"],
            "is_active": doc["is_active"]
        })

    return urls
