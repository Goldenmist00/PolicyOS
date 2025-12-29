from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from pgvector.sqlalchemy import Vector
from app.core.database import Base

class ProviderField(Base):
    __tablename__ = "provider_fields"
    
    id = Column(Integer, primary_key=True, index=True)
    provider_id = Column(Integer, ForeignKey("providers.id"), nullable=False)
    field_name = Column(String, nullable=False, index=True)
    field_type = Column(String, nullable=False)
    sample_value = Column(Text, nullable=True)
    embedding = Column(Vector(384), nullable=True)  # sentence-transformers default dim
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    provider = relationship("Provider", back_populates="fields")
    mappings = relationship("FieldMapping", back_populates="provider_field")
