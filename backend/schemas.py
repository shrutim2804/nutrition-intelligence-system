from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class HealthProfileCreate(BaseModel):
    user_id: int
    age: int
    gender: str
    height: float
    weight: float
    activity_level: str
    dietary_preference: str
    medical_conditions: str | None = None
    dietary_restrictions: str | None = None
    health_goal: str


class FoodDiaryCreate(BaseModel):
    user_id: int
    food_name: str
    meal_type: str
    quantity: str