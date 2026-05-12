from datetime import datetime
from pydantic import BaseModel
from typing import List


class URLCreateRequest(BaseModel):
    original_url: str


class URLCreateResponse(BaseModel):
    short_code: str
    short_url: str
    original_url: str
    created_at: datetime
    expires_at: datetime


class URLStatsItem(BaseModel):
    short_code: str
    short_url: str
    original_url: str
    click_count: int
    created_at: datetime
    expires_at: datetime
    is_active: bool


class AllUrlsResponse(BaseModel):
    total_urls: int
    total_clicks: int
    active_urls: int
    expired_urls: int
    urls: List[URLStatsItem]
