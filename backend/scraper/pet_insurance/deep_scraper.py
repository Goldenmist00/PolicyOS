#!/usr/bin/env python3
"""
Deep Pet Insurance Scraper - Enhanced Version
Performs comprehensive deep scraping with link following and multi-language support
"""

import asyncio
import json
import logging
import re
from datetime import datetime
from pathlib import Path
from typing import Dict, List, Optional, Set
from urllib.parse import urljoin, urlparse, quote

import aiofiles
import aiohttp
from bs4 import BeautifulSoup
from playwright.async_api import async_playwright


class DeepRegionalScraper:
    def __init__(self, region_code: str):
        self.region_code = region_code.upper()
        self.load_enhanced_config()
        self.setup_directories()
        self.setup_logging()
        
        self.visited_urls: Set[str] = set()
        self.collected_forms = []
        self.form_counter = 0
        self.current_depth = 0
        self.max_forms_per_site = 5
        
    def load_enhanced_config(self):
        """Load enhanced regional configuration"""
        with open('enhanced_regional_targets.json', 'r', encoding='utf-8') as f:
            config = json.load(f)
            
        self.region_config = config['regions'].get(self.region_code, {})
        self.target_websites = self.region_config.get('target_websites', [])
        self.major_insurers = self.region_config.get('major_insurers', [])
        self.region_name = self.region_config.get('region_name', self.region_code)
        
        # Deep scraping configuration
        self.deep_config = config.get('deep_scraping_config', {})
        self.max_depth = self.deep_config.get('max_depth', 3)
        self.follow_patterns = self.deep_config.get('follow_patterns', [])
        self.language_variants = self.deep_config.get('language_variants', {})
        
        # Load codeset for validation
        with open('final/codeset.json', 'r') as f:
            self.codeset = json.load(f)
            
    def setup_directories(self):
        """Create enhanced output directories"""
        self.output_dir = Path(f"deep_output_{self.region_code}")
        self.html_dir = self.output_dir / "html_forms"
        self.pdf_dir = self.output_dir / "pdf_forms"
        self.logs_dir = self.output_dir / "logs"
        
        for directory in [self.output_dir, self.html_dir, self.pdf_dir, self.logs_dir]:
            directory.mkdir(parents=True, exist_ok=True)
            
    def setup_logging(self):
        """Setup enhanced logging"""
        log_file = self.logs_dir / f"{self.region_code}_deep_scraper.log"
        
        # Create formatter that handles Unicode properly
        formatter = logging.Formatter('%(asctime)s - %(levelname)s - %(message)s')
        
        # File handler with UTF-8 encoding
        file_handler = logging.FileHandler(log_file, encoding='utf-8')
        file_handler.setFormatter(formatter)
        
        # Console handler
        console_handler = logging.StreamHandler()
        console_handler.setFormatter(formatter)
        
        # Setup logger
        self.logger = logging.getLogger(f"{self.region_code}_deep_scraper")
        self.logger.setLevel(logging.INFO)
        self.logger.addHandler(file_handler)
        self.logger.addHandler(console_handler)
        
    def extract_insurer_name(self, url: str) -> str:
        """Extract insurer name from URL with enhanced mapping"""
        domain = urlparse(url).netloc.lower()
        
        # Enhanced insurer mapping
        insurer_mapping = {
            'petplan': 'PetPlan', 'trupanion': 'Trupanion', 'aspca': 'ASPCA',
            'healthypaws': 'Healthy Paws', 'akc': 'AKC', 'hartville': 'Hartville',
            'santam': 'Santam', 'outsurance': 'Outsurance', 'miway': 'MiWay',
            'budgetdirect': 'Budget Direct', 'aami': 'AAMI', 'medibank': 'Medibank',
            'allianz': 'Allianz', 'directline': 'Direct Line', 'animalfriends': 'Animal Friends',
            'portoseguro': 'Porto Seguro', 'sulamerica': 'SulAmérica', 'bradesco': 'Bradesco',
            'zurich': 'Zurich', 'mapfre': 'Mapfre', 'liberty': 'Liberty',
            'medipet': 'MediPet', 'pawpawpets': 'PawPaw Pets', 'catanddogsure': 'Cat & Dogsure',
            'anicom': 'Anicom', 'ipet': 'iPet', 'rakuten': 'Rakuten',
            'sompo': 'Sompo Japan', 'mitsui': 'Mitsui Sumitomo', 'tokiomarine': 'Tokio Marine',
            'hollard': 'Hollard', 'guidedogs': 'Guide Dogs', 'fetch': 'Fetch',
            'chubb': 'Chubb', 'protectapet': 'ProtectaPet', 'caser': 'Caser',
            'bbva': 'BBVA', 'agila': 'AGILA', 'petlove': 'PetLove',
            'qualicorp': 'Qualicorp', 'gnp': 'GNP'
        }
        
        for key, name in insurer_mapping.items():
            if key in domain:
                return name
                
        # Fallback: extract from domain
        domain_parts = domain.replace('www.', '').split('.')
        return domain_parts[0].title() if domain_parts else 'Unknown'
        
    async def scrape_page_deep(self, page, url: str, depth: int = 0) -> List[Dict]:
        """Deep scrape a single page with link following"""
        if url in self.visited_urls or depth > self.max_depth:
            return []
            
        self.visited_urls.add(url)
        
        try:
            self.logger.info(f"Deep scraping {self.region_code} (depth {depth}): {url}")
            
            await page.goto(url, wait_until='networkidle', timeout=30000)
            await asyncio.sleep(2)
            
            content = await page.content()
            soup = BeautifulSoup(content, 'lxml')
            
            forms_found = []
            
            # Find all forms on this page
            forms = soup.find_all('form')
            
            for form in forms:
                if len(forms_found) >= self.max_forms_per_site:
                    break
                    
                fields = self.extract_form_fields_enhanced(form, url)
                
                if fields:  # Only process forms with fields
                    self.form_counter += 1
                    
                    # Save HTML form
                    await self.save_html_form(form, url)
                    
                    # Create enterprise-format form data
                    form_data = {
                        "metadata": {
                            "source_file": f"{self.region_code}_{self.extract_insurer_name(url)}_form_{self.form_counter}.json",
                            "region": self.region_code,
                            "insurer": self.extract_insurer_name(url),
                            "form_name": f"{self.region_code}_{self.extract_insurer_name(url)}_form_{self.form_counter}",
                            "form_type": self.determine_form_type_enhanced(url, form),
                            "scrape_depth": depth,
                            "last_updated": datetime.now().isoformat()
                        },
                        "fields": fields
                    }
                    
                    forms_found.append(form_data)
                    self.logger.info(f"Extracted {len(fields)} fields from {url} (depth {depth})")
            
            # If we haven't reached max depth, discover and follow links
            if depth < self.max_depth:
                discovered_links = await self.discover_links(page, url)
                
                # Limit the number of links to follow to avoid infinite crawling
                max_links_to_follow = min(5, len(discovered_links))
                
                for link_url in discovered_links[:max_links_to_follow]:
                    if len(self.visited_urls) < 50:  # Global limit
                        child_forms = await self.scrape_page_deep(page, link_url, depth + 1)
                        forms_found.extend(child_forms)
                        
                        # Small delay between requests
                        await asyncio.sleep(1)
            
            return forms_found
            
        except Exception as e:
            self.logger.error(f"Error deep scraping {url}: {e}")
            return []

    async def save_html_form(self, form_soup: BeautifulSoup, url: str):
        """Save HTML form to file"""
        filename = f"{self.region_code}_{self.extract_insurer_name(url)}_form_{self.form_counter}.html"
        html_path = self.html_dir / filename
        
        async with aiofiles.open(html_path, 'w', encoding='utf-8') as f:
            await f.write(str(form_soup))

    def extract_form_fields_enhanced(self, form_soup: BeautifulSoup, url: str) -> Dict:
        """Enhanced form field extraction"""
        fields = {}
        
        # Find all form elements including hidden ones that might be important
        form_elements = form_soup.find_all(['input', 'select', 'textarea', 'button'])
        
        for element in form_elements:
            field_data = self.extract_field_data_enhanced(element, form_soup, url)
            if field_data:
                field_name = field_data['field_name']
                # Avoid duplicates but keep the most complete version
                if field_name not in fields or len(field_data.get('description', '')) > len(fields[field_name].get('description', '')):
                    fields[field_name] = field_data
                
        return fields

    def extract_field_data_enhanced(self, element, form_soup: BeautifulSoup, url: str) -> Optional[Dict]:
        """Enhanced field data extraction with better label detection"""
        field_name = element.get('name', '') or element.get('id', '')
        
        if not field_name:
            return None
            
        field_type = element.get('type', element.name)
        
        # Skip some irrelevant types but keep submit buttons as they might have useful info
        if field_type in ['hidden'] and not any(keyword in field_name.lower() for keyword in ['token', 'id', 'key']):
            return None
            
        # Enhanced label finding
        label_text = self.find_field_label_enhanced(element, form_soup)
        
        # Create enterprise-format field
        field_data = {
            "field_name": field_name.lower(),
            "description": label_text,
            "value": element.get('value', ''),
            "datatype": self.map_datatype_enhanced(field_type),
            "acord_hint": "",
            "codeset_ref": self.get_codeset_reference_enhanced(field_name, label_text),
            "metadata": {
                "source_section": self.categorize_field_enhanced(field_name, label_text, field_type, url),
                "original_name": field_name,
                "source_file": f"{self.region_code}_{self.extract_insurer_name(url)}_form_{self.form_counter}.json",
                "provider": self.extract_insurer_name(url),
                "region": self.region_code,
                "url": url,
                "field_type": field_type,
                "last_updated": datetime.now().isoformat()
            }
        }
        
        return field_data

    def categorize_field_enhanced(self, field_name: str, field_label: str, field_type: str, url: str) -> str:
        """Enhanced field categorization with multi-language support"""
        text = f"{field_name} {field_label}".lower()
        
        # Multi-language keywords
        pet_keywords = ['pet', 'animal', 'dog', 'cat', 'species', 'mascota', 'perro', 'gato', 'tier', 'hund', 'katze']
        owner_keywords = ['name', 'owner', 'policyholder', 'customer', 'nome', 'proprietario', 'cliente', 'nombre', 'propietario']
        address_keywords = ['address', 'street', 'city', 'state', 'zip', 'postal', 'endereco', 'rua', 'cidade', 'direccion', 'calle']
        contact_keywords = ['phone', 'email', 'contact', 'mobile', 'telefone', 'contato', 'telefono', 'contacto']
        
        if any(keyword in text for keyword in pet_keywords):
            return 'pet_info'
        elif any(keyword in text for keyword in owner_keywords):
            return 'owner_info'
        elif any(keyword in text for keyword in address_keywords):
            return 'address_info'
        elif any(keyword in text for keyword in contact_keywords):
            return 'contact_info'
        else:
            return 'general'

    def find_field_label_enhanced(self, element, form_soup: BeautifulSoup) -> str:
        """Enhanced label finding with multiple strategies"""
        field_id = element.get('id')
        
        # Strategy 1: Label with 'for' attribute
        if field_id:
            label = form_soup.find('label', {'for': field_id})
            if label:
                return self.clean_text(label.get_text())
                
        # Strategy 2: Parent label
        parent = element.parent
        if parent:
            label = parent.find('label')
            if label:
                return self.clean_text(label.get_text())
                
        # Strategy 3: aria-label
        aria_label = element.get('aria-label')
        if aria_label:
            return self.clean_text(aria_label)
            
        # Strategy 4: placeholder
        placeholder = element.get('placeholder')
        if placeholder:
            return self.clean_text(placeholder)
            
        return element.get('name', 'Unknown Field')

    def map_datatype_enhanced(self, field_type: str) -> str:
        """Enhanced datatype mapping"""
        type_mapping = {
            'text': 'string', 'email': 'email', 'tel': 'phone', 'number': 'integer',
            'date': 'date', 'select': 'enum', 'textarea': 'text', 'checkbox': 'boolean',
            'radio': 'enum', 'file': 'file', 'hidden': 'string'
        }
        return type_mapping.get(field_type, 'string')

    def get_codeset_reference_enhanced(self, field_name: str, label_text: str) -> str:
        """Enhanced codeset reference detection"""
        text = f"{field_name} {label_text}".lower()
        
        # Check for species references
        for code in self.codeset.get('Species_codes', []):
            if code in text:
                return f"Species_codes.{code}"
                
        return ""

    def clean_text(self, text: str) -> str:
        """Enhanced text cleaning"""
        if not text:
            return ""
        
        # Remove extra whitespace and normalize
        text = re.sub(r'\s+', ' ', text.strip())
        text = re.sub(r'[*:]+\s*$', '', text)  # Remove trailing asterisks/colons
        
        return text

    def determine_form_type_enhanced(self, url: str, form_soup: BeautifulSoup) -> str:
        """Enhanced form type determination with multi-language support"""
        url_lower = url.lower()
        form_text = form_soup.get_text().lower()
        
        # Multi-language form type detection
        quote_keywords = ['quote', 'cotacao', 'cotización', 'devis', 'angebot']
        claim_keywords = ['claim', 'reclamo', 'sinistro', 'réclamation', 'schadensmeldung']
        
        if any(keyword in url_lower or keyword in form_text for keyword in quote_keywords):
            return "Quote Form"
        elif any(keyword in url_lower or keyword in form_text for keyword in claim_keywords):
            return "Claim Form"
        else:
            return "General Form"

    def should_follow_link(self, url: str, base_domain: str) -> bool:
        """Determine if a link should be followed for deep scraping"""
        parsed = urlparse(url)
        
        # Must be same domain
        if parsed.netloc and parsed.netloc != base_domain:
            return False
            
        url_lower = url.lower()
        
        # Check for relevant patterns
        for pattern in self.follow_patterns:
            if pattern in url_lower:
                return True
                
        return False

    async def discover_links(self, page, base_url: str) -> List[str]:
        """Discover relevant links for deep scraping"""
        try:
            content = await page.content()
            soup = BeautifulSoup(content, 'lxml')
            
            base_domain = urlparse(base_url).netloc
            discovered_links = set()
            
            # Find all links
            links = soup.find_all('a', href=True)
            
            for link in links:
                href = link.get('href')
                if not href:
                    continue
                    
                # Convert relative URLs to absolute
                full_url = urljoin(base_url, href)
                
                # Check if we should follow this link
                if self.should_follow_link(full_url, base_domain):
                    discovered_links.add(full_url)
                    
            return list(discovered_links)
            
        except Exception as e:
            self.logger.error(f"Error discovering links from {base_url}: {e}")
            return []

    async def scrape_region_deep(self):
        """Deep scrape all websites for this region"""
        self.logger.info(f"Starting DEEP scraping of {self.region_name} ({self.region_code})")
        
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            context = await browser.new_context(
                user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
            )
            page = await context.new_page()
            
            for base_url in self.target_websites:
                try:
                    forms_from_site = await self.scrape_page_deep(page, base_url, depth=0)
                    self.collected_forms.extend(forms_from_site)
                    
                    self.logger.info(f"Site {base_url}: {len(forms_from_site)} forms collected")
                    
                    # Respectful delay between sites
                    await asyncio.sleep(3)
                    
                except Exception as e:
                    self.logger.error(f"Error processing site {base_url}: {e}")
                    
            await browser.close()
            
        # Save regional data
        await self.save_regional_data_enhanced()
        
        return self.collected_forms

    async def save_regional_data_enhanced(self):
        """Save enhanced regional data"""
        output_file = self.output_dir / f"master_schema_{self.region_code}_deep.json"
        
        regional_schema = {
            "metadata": {
                "region": self.region_code,
                "total_forms": len(self.collected_forms),
                "generated_at": datetime.now().isoformat(),
                "codeset_version": "1.0"
            },
            "forms": self.collected_forms
        }
        
        async with aiofiles.open(output_file, 'w', encoding='utf-8') as f:
            await f.write(json.dumps(regional_schema, indent=2, ensure_ascii=False))
            
        self.logger.info(f"Saved {len(self.collected_forms)} forms to {output_file}")


async def main():
    """Test deep scraper for a single region"""
    import sys
    
    if len(sys.argv) > 1:
        region = sys.argv[1].upper()
    else:
        region = "NA"  # Default to North America
        
    scraper = DeepRegionalScraper(region)
    forms = await scraper.scrape_region_deep()
    
    print(f"\n🎯 {region} DEEP Scraper Results:")
    print(f"Forms collected: {len(forms)}")
    print(f"URLs visited: {len(scraper.visited_urls)}")
    
    if forms:
        insurers = set(form['metadata']['insurer'] for form in forms)
        print(f"Insurers found: {', '.join(insurers)}")
        
        total_fields = sum(len(form['fields']) for form in forms)
        print(f"Total fields extracted: {total_fields}")


if __name__ == "__main__":
    asyncio.run(main())