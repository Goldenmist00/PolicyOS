#!/usr/bin/env python3
"""
Regional Pet Insurance Scraper - Enterprise Level
Scrapes pet insurance data from all 6 regions matching final folder schema
"""

import asyncio
import json
import logging
import re
from datetime import datetime
from pathlib import Path
from typing import Dict, List, Optional, Set
from urllib.parse import urljoin, urlparse

import aiofiles
import aiohttp
from bs4 import BeautifulSoup
from playwright.async_api import async_playwright


class RegionalScraper:
    def __init__(self, region_code: str):
        self.region_code = region_code.upper()
        self.load_regional_config()
        self.setup_directories()
        self.setup_logging()
        
        self.collected_forms = []
        self.form_counter = 0
        
    def load_regional_config(self):
        """Load regional configuration"""
        with open('regional_targets.json', 'r') as f:
            config = json.load(f)
            
        self.region_config = config['regions'].get(self.region_code, {})
        self.target_websites = self.region_config.get('target_websites', [])
        self.major_insurers = self.region_config.get('major_insurers', [])
        self.region_name = self.region_config.get('region_name', self.region_code)
        
        # Load codeset for validation
        with open('final/codeset.json', 'r') as f:
            self.codeset = json.load(f)
            
    def setup_directories(self):
        """Create regional output directories"""
        self.output_dir = Path(f"regional_output_{self.region_code}")
        self.html_dir = self.output_dir / "html_forms"
        self.pdf_dir = self.output_dir / "pdf_forms"
        
        for directory in [self.output_dir, self.html_dir, self.pdf_dir]:
            directory.mkdir(parents=True, exist_ok=True)
            
    def setup_logging(self):
        """Setup regional logging"""
        log_file = self.output_dir / f"{self.region_code}_scraper.log"
        logging.basicConfig(
            level=logging.INFO,
            format='%(asctime)s - %(levelname)s - %(message)s',
            handlers=[
                logging.FileHandler(log_file),
                logging.StreamHandler()
            ]
        )
        self.logger = logging.getLogger(f"{self.region_code}_scraper")
        
    def extract_insurer_name(self, url: str) -> str:
        """Extract insurer name from URL"""
        domain = urlparse(url).netloc.lower()
        
        # Map domains to insurer names
        insurer_mapping = {
            'petplan': 'PetPlan',
            'trupanion': 'Trupanion',
            'aspca': 'ASPCA',
            'healthypaws': 'Healthy Paws',
            'akc': 'AKC',
            'hartville': 'Hartville',
            'santam': 'Santam',
            'outsurance': 'Outsurance',
            'miway': 'MiWay',
            'budgetdirect': 'Budget Direct',
            'aami': 'AAMI',
            'medibank': 'Medibank',
            'allianz': 'Allianz',
            'directline': 'Direct Line',
            'animalfriends': 'Animal Friends',
            'portoseguro': 'Porto Seguro',
            'sulamerica': 'SulAmérica',
            'bradesco': 'Bradesco',
            'zurich': 'Zurich',
            'mapfre': 'Mapfre',
            'liberty': 'Liberty'
        }
        
        for key, name in insurer_mapping.items():
            if key in domain:
                return name
                
        # Fallback: extract from domain
        domain_parts = domain.replace('www.', '').split('.')
        return domain_parts[0].title() if domain_parts else 'Unknown'
        
    def categorize_field(self, field_name: str, field_label: str, field_type: str) -> str:
        """Categorize field using enterprise codeset"""
        text = f"{field_name} {field_label}".lower()
        
        # Map to codeset categories
        if any(keyword in text for keyword in ['pet', 'animal', 'dog', 'cat', 'species']):
            return 'pet_info'
        elif any(keyword in text for keyword in ['name', 'owner', 'policyholder', 'customer']):
            return 'owner_info'
        elif any(keyword in text for keyword in ['address', 'street', 'city', 'state', 'zip', 'postal']):
            return 'address_info'
        elif any(keyword in text for keyword in ['phone', 'email', 'contact', 'mobile']):
            return 'contact_info'
        elif any(keyword in text for keyword in ['policy', 'coverage', 'plan', 'premium']):
            return 'policy_info'
        elif any(keyword in text for keyword in ['injury', 'illness', 'condition', 'medical']):
            return 'medical_info'
        elif any(keyword in text for keyword in ['claim', 'treatment', 'vet', 'hospital']):
            return 'claim_info'
        else:
            return 'general'
            
    def extract_form_fields(self, form_soup: BeautifulSoup, url: str) -> List[Dict]:
        """Extract form fields in enterprise schema format"""
        fields = {}
        
        form_elements = form_soup.find_all(['input', 'select', 'textarea'])
        
        for element in form_elements:
            field_data = self.extract_field_data(element, form_soup, url)
            if field_data:
                field_name = field_data['field_name']
                fields[field_name] = field_data
                
        return fields
        
    def extract_field_data(self, element, form_soup: BeautifulSoup, url: str) -> Optional[Dict]:
        """Extract field data in enterprise format"""
        field_name = element.get('name', '') or element.get('id', '')
        
        if not field_name:
            return None
            
        field_type = element.get('type', element.name)
        if field_type in ['hidden', 'submit', 'button', 'reset']:
            return None
            
        # Find label
        label_text = self.find_field_label(element, form_soup)
        
        # Create enterprise-format field
        field_data = {
            "field_name": field_name.lower(),
            "description": label_text,
            "value": element.get('value', ''),
            "datatype": self.map_datatype(field_type),
            "acord_hint": "",
            "codeset_ref": self.get_codeset_reference(field_name, label_text),
            "metadata": {
                "source_section": self.categorize_field(field_name, label_text, field_type),
                "original_name": field_name,
                "source_file": f"{self.region_code}_{self.extract_insurer_name(url)}_form_{self.form_counter}.json",
                "provider": self.extract_insurer_name(url),
                "region": self.region_code,
                "last_updated": datetime.now().isoformat()
            }
        }
        
        # Add options for select elements
        if element.name == 'select':
            options = []
            for opt in element.find_all('option'):
                option_text = opt.get_text(strip=True)
                if option_text and option_text.lower() not in ['select', 'choose', '']:
                    options.append(option_text)
            if options:
                field_data['options'] = options
                
        return field_data
        
    def map_datatype(self, field_type: str) -> str:
        """Map HTML field types to enterprise datatypes"""
        type_mapping = {
            'text': 'string',
            'email': 'email',
            'tel': 'phone',
            'number': 'integer',
            'date': 'date',
            'select': 'enum',
            'textarea': 'text',
            'checkbox': 'boolean',
            'radio': 'enum'
        }
        return type_mapping.get(field_type, 'string')
        
    def get_codeset_reference(self, field_name: str, label_text: str) -> str:
        """Get codeset reference if applicable"""
        text = f"{field_name} {label_text}".lower()
        
        # Check for injury/illness references
        for code in self.codeset.get('Injury_or_Illness_codes', []):
            if code.replace('_', ' ') in text or code.replace('_', '-') in text:
                return f"Injury_or_Illness_codes.{code}"
                
        # Check for species references
        for code in self.codeset.get('Species_codes', []):
            if code in text:
                return f"Species_codes.{code}"
                
        # Check for policy references
        for code in self.codeset.get('Policy_codes', []):
            if code in text:
                return f"Policy_codes.{code}"
                
        return ""
        
    def find_field_label(self, element, form_soup: BeautifulSoup) -> str:
        """Find field label with multiple strategies"""
        field_id = element.get('id')
        
        # Try label with 'for' attribute
        if field_id:
            label = form_soup.find('label', {'for': field_id})
            if label:
                return self.clean_text(label.get_text())
                
        # Try parent label
        parent = element.parent
        if parent:
            label = parent.find('label')
            if label:
                return self.clean_text(label.get_text())
                
        # Try aria-label
        aria_label = element.get('aria-label')
        if aria_label:
            return self.clean_text(aria_label)
            
        # Try placeholder
        placeholder = element.get('placeholder')
        if placeholder:
            return self.clean_text(placeholder)
            
        return element.get('name', 'Unknown Field')
        
    def clean_text(self, text: str) -> str:
        """Clean and normalize text"""
        if not text:
            return ""
        text = re.sub(r'\s+', ' ', text.strip())
        text = re.sub(r'[*:]+\s*$', '', text)
        return text
        
    def determine_form_type(self, url: str, form_soup: BeautifulSoup) -> str:
        """Determine form type"""
        url_lower = url.lower()
        form_text = form_soup.get_text().lower()
        
        if 'quote' in url_lower or 'quote' in form_text:
            return "Quote Form"
        elif 'claim' in url_lower or 'claim' in form_text:
            return "Claim Form"
        elif 'application' in url_lower or 'apply' in form_text:
            return "Application Form"
        elif 'contact' in url_lower or 'contact' in form_text:
            return "Contact Form"
        else:
            return "General Form"
            
    async def scrape_page(self, page, url: str) -> Optional[Dict]:
        """Scrape a single page"""
        try:
            self.logger.info(f"Scraping {self.region_code}: {url}")
            
            await page.goto(url, wait_until='networkidle', timeout=30000)
            await asyncio.sleep(2)
            
            content = await page.content()
            soup = BeautifulSoup(content, 'lxml')
            
            # Find forms
            forms = soup.find_all('form')
            
            if not forms:
                self.logger.info(f"No forms found on {url}")
                return None
                
            # Process first form (can be extended for multiple forms)
            form = forms[0]
            fields = self.extract_form_fields(form, url)
            
            if not fields:
                self.logger.info(f"No relevant fields found on {url}")
                return None
                
            self.form_counter += 1
            
            # Create enterprise-format form data
            form_data = {
                "metadata": {
                    "source_file": f"{self.region_code}_{self.extract_insurer_name(url)}_form_{self.form_counter}.json",
                    "region": self.region_code,
                    "insurer": self.extract_insurer_name(url),
                    "form_name": f"{self.region_code}_{self.extract_insurer_name(url)}_form_{self.form_counter}",
                    "form_type": self.determine_form_type(url, form),
                    "last_updated": datetime.now().isoformat()
                },
                "fields": fields
            }
            
            self.logger.info(f"Extracted {len(fields)} fields from {url}")
            return form_data
            
        except Exception as e:
            self.logger.error(f"Error scraping {url}: {e}")
            return None
            
    async def scrape_region(self):
        """Scrape all websites for this region"""
        self.logger.info(f"Starting {self.region_name} ({self.region_code}) scraper")
        
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            context = await browser.new_context(
                user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
            )
            page = await context.new_page()
            
            for url in self.target_websites:
                form_data = await self.scrape_page(page, url)
                if form_data:
                    self.collected_forms.append(form_data)
                    
                await asyncio.sleep(2)  # Respectful delay
                
            await browser.close()
            
        # Save regional data
        await self.save_regional_data()
        
        return self.collected_forms
        
    async def save_regional_data(self):
        """Save data in enterprise schema format"""
        output_file = self.output_dir / f"master_schema_{self.region_code}.json"
        
        regional_schema = {
            "metadata": {
                "region": self.region_code,
                "total_forms": len(self.collected_forms),
                "generated_at": datetime.now().isoformat(),
                "codeset_version": "1.0"
            },
            "forms": self.collected_forms
        }
        
        async with aiofiles.open(output_file, 'w') as f:
            await f.write(json.dumps(regional_schema, indent=2))
            
        self.logger.info(f"Saved {len(self.collected_forms)} forms to {output_file}")


async def main():
    """Test single region scraper"""
    import sys
    
    if len(sys.argv) > 1:
        region = sys.argv[1].upper()
    else:
        region = "NA"  # Default to North America
        
    scraper = RegionalScraper(region)
    forms = await scraper.scrape_region()
    
    print(f"\n🎯 {region} Regional Scraper Results:")
    print(f"Forms collected: {len(forms)}")
    
    if forms:
        insurers = set(form['metadata']['insurer'] for form in forms)
        print(f"Insurers found: {', '.join(insurers)}")


if __name__ == "__main__":
    asyncio.run(main())