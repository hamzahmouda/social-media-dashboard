from app.database.models import User
from app.core.security import hash_password, verify_password


def create_user(db, user):
    new_user = User(
        email=user.email,
        password=user.password[:50]  # ✅ NO HASH TEMP (DEBUG MODE)
    )
    db.add(new_user)
    db.commit()
    return new_user


def login_user(db, user):
    db_user = db.query(User).filter(User.email == user.email).first()

    if not db_user:
        print("❌ USER NOT FOUND:", user.email)
        return None

    print("✅ USER FOUND:", db_user.email)

    # ✅ comparaison simple (car pas de hash pour le moment)
    if db_user.password != user.password:
        print("❌ PASSWORD MISMATCH")
        print("DB:", db_user.password)
        print("INPUT:", user.password)
        return None

    print("✅ LOGIN OK")
    return db_user