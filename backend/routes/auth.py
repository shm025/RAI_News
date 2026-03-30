from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/api/auth", tags=["auth"])


class LoginRequest(BaseModel):
    user_id: str


class LoginResponse(BaseModel):
    user_id: str
    message: str


@router.post("/login", response_model=LoginResponse)
def login(req: LoginRequest):
    """Mock login -- accepts any user_id, no password required."""
    return LoginResponse(user_id=req.user_id, message="Login successful")
