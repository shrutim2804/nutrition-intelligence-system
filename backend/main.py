from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pwdlib import PasswordHash

import models
import schemas

from database import engine, SessionLocal


app = FastAPI()


# Allow React frontend to communicate with FastAPI backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


password_hash = PasswordHash.recommended()


models.Base.metadata.create_all(bind=engine)


# Database connection dependency
def get_db():
    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# Home API
@app.get("/")
def home():
    return {
        "message": "Nutrition Intelligence API is running successfully"
    }


# User Registration API
@app.post("/register")
def register_user(
    user: schemas.UserCreate,
    db: Session = Depends(get_db)
):

    # Check whether email already exists
    existing_user = db.query(models.User).filter(
        models.User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # Create new user with hashed password
    new_user = models.User(
        name=user.name,
        email=user.email,
        password=password_hash.hash(user.password)
    )

    # Save user in database
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User registered successfully",
        "user_id": new_user.id,
        "name": new_user.name,
        "email": new_user.email
    }


# User Login API
@app.post("/login")
def login_user(
    user: schemas.UserLogin,
    db: Session = Depends(get_db)
):

    # Find user using email
    existing_user = db.query(models.User).filter(
        models.User.email == user.email
    ).first()

    # Check if user exists
    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # Verify password
    if not password_hash.verify(
        user.password,
        existing_user.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    return {
        "message": "Login successful",
        "user_id": existing_user.id,
        "name": existing_user.name,
        "email": existing_user.email
    }


# Health Profile API
@app.post("/health-profile")
def create_health_profile(
    profile: schemas.HealthProfileCreate,
    db: Session = Depends(get_db)
):

    # Check if user exists
    user = db.query(models.User).filter(
        models.User.id == profile.user_id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    # Create health profile
    new_profile = models.HealthProfile(
        user_id=profile.user_id,
        age=profile.age,
        gender=profile.gender,
        height=profile.height,
        weight=profile.weight,
        activity_level=profile.activity_level,
        dietary_preference=profile.dietary_preference,
        medical_conditions=profile.medical_conditions,
        dietary_restrictions=profile.dietary_restrictions,
        health_goal=profile.health_goal
    )

    # Save in database
    db.add(new_profile)
    db.commit()
    db.refresh(new_profile)

    return {
        "message": "Health profile created successfully",
        "profile_id": new_profile.id,
        "user_id": new_profile.user_id
    }


# Add Food Diary Entry API
@app.post("/food-diary")
def add_food_diary(
    food: schemas.FoodDiaryCreate,
    db: Session = Depends(get_db)
):

    # Check if user exists
    user = db.query(models.User).filter(
        models.User.id == food.user_id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    # Create food diary entry
    new_food_entry = models.FoodDiary(
        user_id=food.user_id,
        food_name=food.food_name,
        meal_type=food.meal_type,
        quantity=food.quantity
    )

    # Save in database
    db.add(new_food_entry)
    db.commit()
    db.refresh(new_food_entry)

    return {
        "message": "Food entry added successfully",
        "food_entry_id": new_food_entry.id,
        "food_name": new_food_entry.food_name,
        "meal_type": new_food_entry.meal_type
    }


# Get Food Diary Entries API
@app.get("/food-diary/{user_id}")
def get_food_diary(
    user_id: int,
    db: Session = Depends(get_db)
):

    # Check if user exists
    user = db.query(models.User).filter(
        models.User.id == user_id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    # Get all food entries of the user
    food_entries = db.query(models.FoodDiary).filter(
        models.FoodDiary.user_id == user_id
    ).all()

    return {
        "user_id": user_id,
        "food_entries": food_entries
    }