from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.db import SessionLocal
from app.video.service import process_url
from app.database.models import Video

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


from app.auth.dependencies import get_current_user

@router.post("/add")
def add_video(url: str,
              list_id: int,
              user=Depends(get_current_user),
              db: Session = Depends(get_db)):

    data = process_url(url)

    video = Video(
        title=data["title"],
        platform=data["platform"],
        url=url,
        user_email=user,
        list_id=list_id,  # ✅ IMPORTANT

        views=data.get("views"),
        duration=data.get("duration"),
        upload_date=data.get("upload_date"),
        description=data.get("description"),
        thumbnail=data.get("thumbnail")
    )

    db.add(video)
    db.commit()

    return {"message": "Video saved ✅"}


@router.get("/my")
def my_videos(list_id: int,
              user=Depends(get_current_user),
              db: Session = Depends(get_db)):

    videos = db.query(Video).filter(
        Video.user_email == user,
        Video.list_id == list_id
    ).all()

    return videos

import pandas as pd
from fastapi.responses import FileResponse

@router.get("/export")
def export_videos(user=Depends(get_current_user),
                  db: Session = Depends(get_db)):

    videos = db.query(Video).filter(Video.user_email == user).all()

    data = []

    for v in videos:
        data.append({
            "title": v.title,
            "views": v.views,
            "duration": v.duration,
            "date": v.upload_date,
            "platform": v.platform,
            "url": v.url
        })

    df = pd.DataFrame(data)
    df["url"] = df["url"].apply(lambda x: f'=HYPERLINK("{x}", "Open Video")')

    file_path = "videos.xlsx"
    df.to_excel(file_path, index=False)

    return FileResponse(file_path, filename="videos.xlsx")

@router.delete("/delete/{video_id}")
def delete_video(video_id: int, db: Session = Depends(get_db)):
    video = db.query(Video).filter(Video.id == video_id).first()

    if video:
        db.delete(video)
        db.commit()

    return {"message": "Video deleted"}