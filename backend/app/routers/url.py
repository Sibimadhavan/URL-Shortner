from fastapi import APIRouter, HTTPException
import os
from app.schemas.url import URLCreateRequest, URLCreateResponse, AllUrlsResponse
from app.services.url_service import create_short_url
from app.services.analytics_service import get_all_urls_statistics
from app.utils.validators import is_valid_url, is_already_shortened_url, is_malicious_url
from urllib.parse import urlparse

router = APIRouter()

BASE_URL = os.getenv("BASE_URL", "http://localhost:8000")
EXPIRATION_HOURS = int(os.getenv("EXPIRATION_HOURS", "24"))
CODE_LENGTH = int(os.getenv("SHORT_CODE_LENGTH", "5"))


@router.post("/api/v1/urls/shorten", response_model=URLCreateResponse)
async def shorten_url(request: URLCreateRequest):
    original_url = request.original_url.strip()

    if not is_valid_url(original_url):
        raise HTTPException(status_code=400, detail={
            "error": {"code": "INVALID_URL", "message": "The provided URL is not valid"}
        })

    if is_already_shortened_url(original_url, urlparse(BASE_URL).hostname):
        raise HTTPException(status_code=400, detail={
            "error": {"code": "RECURSIVE_SHORTEN", "message": "Cannot shorten a URL that is already shortened"}
        })

    if is_malicious_url(original_url):
        raise HTTPException(status_code=400, detail={
            "error": {"code": "MALICIOUS_URL", "message": "The provided URL appears to be malicious"}
        })

    result = await create_short_url(
        original_url=original_url,
        base_url=BASE_URL,
        expiration_hours=EXPIRATION_HOURS,
        code_length=CODE_LENGTH
    )

    if not result:
        raise HTTPException(status_code=500, detail={
            "error": {"code": "CREATION_FAILED", "message": "Failed to create shortened URL"}
        })

    return URLCreateResponse(
        short_code=result["short_code"],
        short_url=result["short_url"],
        original_url=result["original_url"],
        created_at=result["created_at"],
        expires_at=result["expires_at"]
    )


@router.get("/api/v1/urls/admin/all-urls", response_model=AllUrlsResponse)
async def get_all_urls_admin():
    urls = await get_all_urls_statistics()
    total_urls = len(urls)
    total_clicks = sum(u["click_count"] for u in urls)
    active_urls = sum(1 for u in urls if u["is_active"])
    expired_urls = total_urls - active_urls
    return AllUrlsResponse(
        total_urls=total_urls,
        total_clicks=total_clicks,
        active_urls=active_urls,
        expired_urls=expired_urls,
        urls=urls
    )
