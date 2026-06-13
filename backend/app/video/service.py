from app.extractors.youtube_api import extract_youtube

def process_url(url):
    if "youtube" in url:
        return extract_youtube(url)

    if "instagram" in url:
        return {"title": "Instagram post", "platform": "Instagram", "url": url}

    if "facebook" in url:
        return {"title": "Facebook post", "platform": "Facebook", "url": url}