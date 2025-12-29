from sqlalchemy import Column, Integer, String, DateTime, Enum as SQLEnum, Text
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.provider import VerticalType

class StandardField(Base):
    __tablename__ = "standard_fields"
    
    id = Column(Integer, primary_key=True, index=True)
    vertical = Column(SQLEnum(VerticalType), nullable=False, index=True)
    field_name = Column(String, nullable=False, index=True)
    field_type = Column(String, nullable=False)  # text, number, date, boolean, etc.
    description = Column(Text, nullable=True)
    is_required = Column(Integer, default=0)  # 0=optional, 1=required
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    mappings = relationship("FieldMapping", back_populates="standard_field")
