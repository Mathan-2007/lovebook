from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import auth_routes
from routers import chapter_routes

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ROUTERS (AFTER app = FastAPI())
app.include_router(auth_routes.router, prefix="/auth")
app.include_router(chapter_routes.router)
