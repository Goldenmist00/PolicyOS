from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from app.models.provider import VerticalType

class ProviderBase(BaseModel):
    name: str
    vertical: VerticalType
    description: Optional[str] = None

class ProviderCreate(ProviderBase):
    pass

class ProviderUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None

class ProviderResponse(ProviderBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True
