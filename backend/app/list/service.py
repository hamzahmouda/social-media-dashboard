from app.database.models import VideoList


def create_list(db, name, user_email):
    new_list = VideoList(
        name=name,
        user_email=user_email
    )

    db.add(new_list)
    db.commit()
    db.refresh(new_list)

    return new_list


def get_user_lists(db, user_email):
    return db.query(VideoList).filter(VideoList.user_email == user_email).all()