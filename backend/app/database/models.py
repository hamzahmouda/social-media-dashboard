from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database.db import Base


# ✅ USER
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True)
    password = Column(String)


# ✅ LIST (renommé mais cohérent avec ton projet)
class VideoList(Base):
    __tablename__ = "lists"

    id = Column(Integer, primary_key=True)
    name = Column(String)
    user_email = Column(String)

    # ✅ relation vers vidéos
    videos = relationship(
        "Video",
        back_populates="video_list",
        cascade="all, delete"  # 🔥 important pour supprimer automatiquement
    )


# ✅ VIDEO
class Video(Base):
    __tablename__ = "videos"

    id = Column(Integer, primary_key=True)
    title = Column(String)
    platform = Column(String)
    url = Column(String)
    user_email = Column(String)

    # ✅ relation vers list
    list_id = Column(Integer, ForeignKey("lists.id"))
    video_list = relationship("VideoList", back_populates="videos")

    # ✅ data
    views = Column(Integer)
    duration = Column(Integer)
    upload_date = Column(String)
    description = Column(String)
    thumbnail = Column(String)