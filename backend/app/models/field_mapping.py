from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Float, Enum as SQLEnum
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
import enum
from app.core.database import Base

class MappingStatus(str, enum.Enum):
    SUGGESTED = "suggested"
    ACCEPTED = "accepted"
    REJECTED = "rejected"
    MANUAL = "manual"

class FieldMapping(Base):
    __tablename__ = "field_mappings"
    
    id = Column(Integer, primary_key=True, index=True)
    provider_field_id = Column(Integer, ForeignKey("provider_fields.id"), nullable=False)
    standard_field_id = Column(Integer, ForeignKey("standard_fields.id"), nullable=False)
    confidence_score = Column(Float, nullable=True)  # AI confidence 0-1
    status = Column(SQLEnum(MappingStatus), default=MappingStatus.SUGGESTED)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    provider_field = relationship("ProviderField", back_populates="mappings")
    standard_field = relationship("StandardField", back_populates="mappings")
