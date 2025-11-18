from fastapi import APIRouter, HTTPException, Request, Depends
from database import db
from bson import ObjectId
import jwt
import os

router = APIRouter()

SECRET = os.getenv("JWT_SECRET")

def serialize(chapter):
    return {
        "id": str(chapter["_id"]),
        "title": chapter["title"],
        "content": chapter["content"]
    }

# --- AUTH HELPERS ---

def get_user_role(request: Request):
    token = request.headers.get("Authorization")

    if not token:
        raise HTTPException(401, "Missing token")

    token = token.replace("Bearer ", "")

    try:
        payload = jwt.decode(token, SECRET, algorithms=["HS256"])
        return payload.get("role")
    except:
        raise HTTPException(401, "Invalid token")


def require_admin(role: str):
    if role != "admin":
        raise HTTPException(403, "Only admin allowed")


# --- ROUTES ---

@router.get("/chapters")
async def get_chapters():
    chapters = []
    async for ch in db.chapters.find():
        chapters.append(serialize(ch))
    return chapters


@router.get("/chapters/{chapter_id}")
async def get_chapter(chapter_id: str):
    chapter = await db.chapters.find_one({"_id": ObjectId(chapter_id)})
    if not chapter:
        raise HTTPException(404, "Chapter not found")
    return serialize(chapter)


@router.post("/chapters")
async def create_chapter(request: Request):
    role = get_user_role(request)
    require_admin(role)

    data = await request.json()
    title = data.get("title")
    content = data.get("content")

    if not title or not content:
        raise HTTPException(400, "Missing fields")

    result = await db.chapters.insert_one({"title": title, "content": content})
    return {"message": "Chapter created", "id": str(result.inserted_id)}


@router.put("/chapters/{chapter_id}")
async def update_chapter(chapter_id: str, request: Request):
    role = get_user_role(request)
    require_admin(role)

    data = await request.json()

    updated = await db.chapters.update_one(
        {"_id": ObjectId(chapter_id)},
        {"$set": data}
    )

    if updated.matched_count == 0:
        raise HTTPException(404, "Chapter not found")

    return {"message": "Chapter updated"}


@router.delete("/chapters/{chapter_id}")
async def delete_chapter(chapter_id: str, request: Request):
    role = get_user_role(request)
    require_admin(role)

    deleted = await db.chapters.delete_one({"_id": ObjectId(chapter_id)})

    if deleted.deleted_count == 0:
        raise HTTPException(404, "Chapter not found")

    return {"message": "Chapter deleted"}
