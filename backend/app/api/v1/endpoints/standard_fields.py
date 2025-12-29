from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.standard_field import StandardField
from app.models.provider import VerticalType
from app.schemas.standard_field import StandardFieldCreate, StandardFieldResponse

router = APIRouter()

@router.post("/", response_model=StandardFieldResponse, status_code=201)
def create_standard_field(field: StandardFieldCreate, db: Session = Depends(get_db)):
    db_field = StandardField(**field.model_dump())
    db.add(db_field)
    db.commit()
    db.refresh(db_field)
    return db_field

@router.get("/", response_model=List[StandardFieldResponse])
def list_standard_fields(vertical: VerticalType = None, db: Session = Depends(get_db)):
    query = db.query(StandardField)
    if vertical:
        query = query.filter(StandardField.vertical == vertical)
    return query.all()

@router.get("/{field_id}", response_model=StandardFieldResponse)
def get_standard_field(field_id: int, db: Session = Depends(get_db)):
    field = db.query(StandardField).filter(StandardField.id == field_id).first()
    if not field:
        raise HTTPException(status_code=404, detail="Standard field not found")
    return field
