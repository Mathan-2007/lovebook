from fastapi import APIRouter, HTTPException
from database import db
from auth import create_token
import bcrypt

router = APIRouter()

@router.post("/login")
async def login(data: dict):
    username = data.get("username")
    password = data.get("password")

    user = await db.users.find_one({"username": username})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    if not bcrypt.checkpw(password.encode(), user["password"].encode()):
        raise HTTPException(status_code=401, detail="Invalid password")

    token = create_token(username, user["role"])
    return {"token": token, "role": user["role"]}
