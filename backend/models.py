from sqlalchemy import Column, Integer, String, Float, ForeignKey
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    email = Column(
        String,
        unique=True,
        index=True,
        nullable=False
    )

    password = Column(String, nullable=False)


class HealthProfile(Base):
    __tablename__ = "health_profiles"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    age = Column(Integer, nullable=False)

    gender = Column(String, nullable=False)

    height = Column(Float, nullable=False)

    weight = Column(Float, nullable=False)

    activity_level = Column(String, nullable=False)

    dietary_preference = Column(String, nullable=False)
    medical_conditions = Column(String, nullable=True)

    dietary_restrictions = Column(String, nullable=True)

    health_goal = Column(String, nullable=False)
class FoodDiary(Base):
    __tablename__ = "food_diary"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    food_name = Column(String, nullable=False)

    meal_type = Column(String, nullable=False)

    quantity = Column(String, nullable=False)