from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.db import SessionLocal
from app.list.schemas import ListCreate
from app.list.service import create_list, get_user_lists
from app.auth.dependencies import get_current_user

# ✅ IMPORTANT : BON NOMS
from app.database.models import VideoList, Video

router = APIRouter()


# ✅ DB SESSION
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ✅ CREATE LIST
@router.post("/create")
def create_new_list(
        list_data: ListCreate,
        user=Depends(get_current_user),
        db: Session = Depends(get_db)
):

    new_list = create_list(db, list_data.name, user)

    return {
        "message": "List created ✅",
        "id": new_list.id
    }


# ✅ GET LISTS
@router.get("/")
def retrieve_lists(
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    lists = get_user_lists(db, user)
    return lists


# ✅ DELETE LIST ✅✅✅
@router.delete("/delete/{list_id}")
def delete_list(
    list_id: int,
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    try:
        # ✅ utiliser VideoList (PAS List)
        target_list = db.query(VideoList).filter(
            VideoList.id == list_id,
            VideoList.user_email == user
        ).first()

        if not target_list:
            return {"error": "List not found"}

        # ✅ supprimer vidéos liées
        db.query(Video).filter(Video.list_id == list_id).delete()

        # ✅ supprimer liste
        db.delete(target_list)

        db.commit()

        return {"message": "List + videos deleted ✅"}

    except Exception as e:
        db.rollback()
        return {"error": str(e)}