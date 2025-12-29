#!/usr/bin/env python3
"""
Migrate master_schema_consolidated.json to Neon database
Loads all providers, forms, and fields from the consolidated schema
"""
import sys
import json
from pathlib import Path
from datetime import datetime

sys.path.insert(0, str(Path(__file__).parent.parent))

from app.core.database import SessionLocal
from app.models.provider import Provider, VerticalType
from app.models.standard_field import StandardField
from app.models.provider_field import ProviderField

def load_master_schema():
    """Load the master schema JSON file"""
    schema_path = Path(__file__).parent.parent / "data" / "master_schema_consolidated.json"
    
    if not schema_path.exists():
        print(f"❌ Error: Master schema not found at {schema_path}")
        sys.exit(1)
    
    print(f"📂 Loading master schema from {schema_path}")
    with open(schema_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def get_vertical_from_category(category: str) -> VerticalType:
    """Map category to vertical type"""
    category_lower = category.lower()
    
    if 'pet' in category_lower or 'animal' in category_lower:
        return VerticalType.PET
    elif 'auto' in category_lower or 'vehicle' in category_lower or 'car' in category_lower:
        return VerticalType.AUTO
    elif 'health' in category_lower or 'medical' in category_lower:
        return VerticalType.HEALTH
    elif 'home' in category_lower or 'property' in category_lower:
        return VerticalType.HOME
    elif 'life' in category_lower:
        return VerticalType.LIFE
    else:
        return VerticalType.PET  # Default to pet for now

def migrate_data():
    """Migrate all data from master schema to database"""
    
    db = SessionLocal()
    
    try:
        master_data = load_master_schema()
        
        print("\n📊 Master Schema Statistics:")
        metadata = master_data.get('metadata', {})
        print(f"   • Total Regions: {metadata.get('total_regions', 0)}")
        print(f"   • Total Forms: {metadata.get('total_forms', 0)}")
        print(f"   • Total Fields: {metadata.get('total_fields', 0)}")
        print(f"   • Total Insurers: {metadata.get('total_insurers', 0)}")
        
        regions = master_data.get('regions', {})
        
        provider_count = 0
        field_count = 0
        
        print("\n🔄 Migrating data to Neon database...")
        
        for region_name, region_data in regions.items():
            print(f"\n📍 Processing region: {region_name}")
            
            insurers = region_data.get('insurers', {})
            forms = region_data.get('forms', [])
            
            # Create providers
            for insurer_name, insurer_data in insurers.items():
                # Check if provider already exists
                existing_provider = db.query(Provider).filter(
                    Provider.name == insurer_name
                ).first()
                
                if not existing_provider:
                    # Determine vertical based on forms
                    vertical = VerticalType.PET  # Default
                    
                    provider = Provider(
                        name=insurer_name,
                        vertical=vertical,
                        description=f"{insurer_name} - {region_name} region"
                    )
                    db.add(provider)
                    provider_count += 1
                    print(f"   ✅ Added provider: {insurer_name}")
            
            # Commit providers first
            db.commit()
            
            # Process forms and fields
            for form in forms:
                form_metadata = form.get('metadata', {})
                insurer_name = form_metadata.get('insurer', 'Unknown')
                
                # Get provider
                provider = db.query(Provider).filter(
                    Provider.name == insurer_name
                ).first()
                
                if not provider:
                    continue
                
                fields = form.get('fields', {})
                
                for field_name, field_data in fields.items():
                    field_metadata = field_data.get('metadata', {})
                    
                    # Check if field already exists for this provider
                    existing_field = db.query(ProviderField).filter(
                        ProviderField.provider_id == provider.id,
                        ProviderField.field_name == field_name
                    ).first()
                    
                    if not existing_field:
                        provider_field = ProviderField(
                            provider_id=provider.id,
                            field_name=field_name,
                            field_type=field_data.get('datatype', 'string'),
                            sample_value=field_data.get('value', '')
                        )
                        db.add(provider_field)
                        field_count += 1
            
            # Commit after each region
            db.commit()
            print(f"   ✅ Processed {len(forms)} forms from {region_name}")
        
        print(f"\n✅ Migration complete!")
        print(f"   • Providers added: {provider_count}")
        print(f"   • Fields added: {field_count}")
        
    except Exception as e:
        print(f"\n❌ Error during migration: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    print("🚀 Starting Master Schema Migration to Neon")
    print("=" * 60)
    migrate_data()
