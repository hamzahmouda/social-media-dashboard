from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.db import SessionLocal
from app.auth.schemas import UserCreate, UserLogin
from app.auth.service import create_user, login_user
from app.core.security import create_token

router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


from sqlalchemy.exc import IntegrityError


@router.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    try:
        new_user = create_user(db, user)
        return {"message": "✅ Account created successfully"}

    except IntegrityError:
        return {"error": "❌ Email already exists"}

    except Exception as e:
        return {"error": str(e)}


@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = login_user(db, user)

    if not db_user:
        return {"error": "Invalid email or password ❌"}

    token = create_token({"sub": db_user.email})

    return {
        "message": "Login success ✅",
        "token": token
    }

