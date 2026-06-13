from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.auth.routes import router as auth_router
from app.video.routes import router as video_router
from app.database.db import engine, Base
from app.list.routes import router as list_router

# ✅ CREATE APP
app = FastAPI()

# ✅ CORS (IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500"],  # ✅ allow frontend (dev)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ DB
Base.metadata.create_all(bind=engine)

# ✅ ROUTES
app.include_router(auth_router, prefix="/auth")
app.include_router(video_router, prefix="/video")
app.include_router(list_router, prefix="/list")

# ✅ TEST
@app.get("/")
def root():
    return {"message": "API RUNNING ✅"}