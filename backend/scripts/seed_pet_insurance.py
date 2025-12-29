"""Seed database with Pet Insurance standard fields"""
import sys
sys.path.insert(0, '.')

from app.core.database import SessionLocal
from app.models.standard_field import StandardField
from app.models.provider import VerticalType

def seed_pet_insurance_fields():
    db = SessionLocal()
    
    pet_fields = [
        {"field_name": "pet_name", "field_type": "text", "description": "Name of the pet", "is_required": 1},
        {"field_name": "pet_type", "field_type": "text", "description": "Type of pet (dog, cat, etc.)", "is_required": 1},
        {"field_name": "pet_breed", "field_type": "text", "description": "Breed of the pet", "is_required": 1},
        {"field_name": "pet_age", "field_type": "number", "description": "Age of the pet in years", "is_required": 1},
        {"field_name": "pet_weight", "field_type": "number", "description": "Weight of the pet in pounds", "is_required": 0},
        {"field_name": "owner_name", "field_type": "text", "description": "Name of the pet owner", "is_required": 1},
        {"field_name": "owner_email", "field_type": "email", "description": "Email of the pet owner", "is_required": 1},
        {"field_name": "owner_phone", "field_type": "phone", "description": "Phone number of the pet owner", "is_required": 1},
        {"field_name": "coverage_type", "field_type": "text", "description": "Type of coverage (accident, illness, wellness)", "is_required": 1},
        {"field_name": "deductible", "field_type": "number", "description": "Deductible amount", "is_required": 1},
        {"field_name": "premium", "field_type": "number", "description": "Monthly premium amount", "is_required": 1},
        {"field_name": "policy_start_date", "field_type": "date", "description": "Policy start date", "is_required": 1},
    ]
    
    for field_data in pet_fields:
        field = StandardField(vertical=VerticalType.PET, **field_data)
        db.add(field)
    
    db.commit()
    print(f"✅ Seeded {len(pet_fields)} Pet Insurance standard fields")
    db.close()

if __name__ == "__main__":
    seed_pet_insurance_fields()
