from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from app.models.provider import VerticalType

class StandardFieldBase(BaseModel):
    vertical: VerticalType
    field_name: str
    field_type: str
    description: Optional[str] = None
    is_required: int = 0

class StandardFieldCreate(StandardFieldBase):
    pass

class StandardFieldResponse(StandardFieldBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True
