from sqlalchemy import Column, Integer, String, DateTime, Enum as SQLEnum
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
import enum
from app.core.database import Base

class VerticalType(str, enum.Enum):
    PET = "pet"
    AUTO = "auto"
    HEALTH = "health"
    HOME = "home"
    LIFE = "life"

class Provider(Base):
    __tablename__ = "providers"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False, index=True)
    vertical = Column(SQLEnum(VerticalType), nullable=False, index=True)
    description = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    fields = relationship("ProviderField", back_populates="provider", cascade="all, delete-orphan")
