import re
from urllib.parse import urlparse


def is_valid_url(url: str) -> bool:
    try:
        result = urlparse(url)
        return all([result.scheme, result.netloc])
    except Exception:
        return False


def is_already_shortened_url(url: str, base_url: str = "localhost") -> bool:
    parsed = urlparse(url)
    hostname = parsed.hostname or parsed.netloc

    if base_url in hostname:
        return True

    shortener_patterns = [
        r'.*\.(?:co|me|ly|be|to|in|cc|ws|bz|es|at|ag|am|gd|id|su|vg|tk|ml|ga|cf|gq|li|us|bit|is|gl|so|gd|ad|ms|st|ac)$',
        r'goo\.gl',
        r'bit\.ly',
        r't\.co',
        r'ow\.ly',
        r'j\.mp',
        r'wp\.me',
        r'fb\.me',
        r'amzn\.to',
        r'tinyurl\.com',
    ]

    for pattern in shortener_patterns:
        if re.search(pattern, hostname):
            return True

    return False


def is_malicious_url(url: str) -> bool:
    suspicious_patterns = [
        r'javascript:',
        r'data:',
        r'vbscript:',
        r'on\w+\s*=',
    ]

    for pattern in suspicious_patterns:
        if re.search(pattern, url, re.IGNORECASE):
            return True

    return False
