import yt_dlp

def extract_youtube(url):
    ydl_opts = {"quiet": True}

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=False)

    return {
        "title": info.get("title"),
        "platform": "YouTube",
        "url": url,

        # ✅ NEW DATA
        "views": info.get("view_count"),
        "duration": info.get("duration"),
        "upload_date": info.get("upload_date"),
        "description": info.get("description"),
        "thumbnail": info.get("thumbnail")
    }