#!/usr/bin/env python3
"""
Utility functions for Nationwide Pet Insurance Scraper
"""

import re
from typing import List, Dict, Optional
from urllib.parse import urlparse, urljoin
from bs4 import BeautifulSoup
from config import FIELD_CATEGORIES, RELEVANT_KEYWORDS, FORM_TYPES, PET_TYPES


def is_internal_link(url: str, base_domain: str = "www.petinsurance.com") -> bool:
    """Check if URL is internal and relevant to our scraping scope"""
    if not url or url.startswith('#') or url.startswith('javascript:'):
        return False
        
    parsed = urlparse(url)
    
    # Check if it's external
    if parsed.netloc and parsed.netloc != base_domain:
        return False
        
    # Check for relevant keywords
    url_lower = url.lower()
    return any(keyword in url_lower for keyword in RELEVANT_KEYWORDS)


def categorize_field(field_name: str, field_label: str) -> str:
    """Categorize form field based on name and label"""
    field_text = f"{field_name} {field_label}".lower()
    
    for category, keywords in FIELD_CATEGORIES.items():
        if any(keyword in field_text for keyword in keywords):
            return category
            
    return "general"


def determine_form_type(url: str, form_soup: BeautifulSoup) -> str:
    """Determine the type of form based on URL and content"""
    url_lower = url.lower()
    form_text = form_soup.get_text().lower()
    
    for form_type, keywords in FORM_TYPES.items():
        if form_type == "general":
            continue
            
        for keyword in keywords:
            if keyword in url_lower or keyword in form_text:
                return form_type.title()
                
    return "General"


def detect_pet_types(form_soup: BeautifulSoup) -> List[str]:
    """Detect what pet types the form targets"""
    form_text = form_soup.get_text().lower()
    detected_types = []
    
    for pet_type in PET_TYPES:
        if pet_type in form_text:
            detected_types.append(pet_type)
            
    return detected_types if detected_types else ["dog", "cat"]  # Default assumption


def find_field_label(element, form_soup: BeautifulSoup) -> str:
    """Find the label associated with a form field"""
    field_id = element.get('id')
    field_name = element.get('name')
    
    # Try to find label by 'for' attribute
    if field_id:
        label = form_soup.find('label', {'for': field_id})
        if label:
            return clean_text(label.get_text())
            
    # Try to find label by proximity (parent/sibling)
    parent = element.parent
    if parent:
        # Check for label in parent
        label = parent.find('label')
        if label:
            return clean_text(label.get_text())
            
        # Check for text in parent that might be a label
        parent_text = parent.get_text(strip=True)
        if parent_text and len(parent_text) < 100:  # Reasonable label length
            return clean_text(parent_text)
            
    # Try aria-label
    aria_label = element.get('aria-label')
    if aria_label:
        return clean_text(aria_label)
        
    # Try placeholder as fallback
    placeholder = element.get('placeholder')
    if placeholder:
        return clean_text(placeholder)
        
    # Try title attribute
    title = element.get('title')
    if title:
        return clean_text(title)
        
    return field_name or element.get('id', 'Unknown Field')


def clean_text(text: str) -> str:
    """Clean and normalize text"""
    if not text:
        return ""
        
    # Remove extra whitespace and normalize
    text = re.sub(r'\s+', ' ', text.strip())
    
    # Remove common form artifacts
    text = re.sub(r'\*\s*$', '', text)  # Remove trailing asterisks
    text = re.sub(r':\s*$', '', text)   # Remove trailing colons
    
    return text


def extract_field_data(element, form_soup: BeautifulSoup) -> Optional[Dict]:
    """Extract comprehensive data from a single form field"""
    field_name = element.get('name', '')
    field_id = element.get('id', '')
    
    if not field_name and not field_id:
        return None
        
    # Skip hidden fields and buttons unless they're important
    field_type = element.get('type', element.name)
    if field_type in ['hidden', 'submit', 'button', 'reset'] and not field_name:
        return None
        
    # Find associated label
    label_text = find_field_label(element, form_soup)
    
    # Determine field type
    if element.name == 'select':
        field_type = 'dropdown'
    elif element.name == 'textarea':
        field_type = 'textarea'
        
    # Extract all relevant attributes
    field_data = {
        "type": field_type,
        "input_name": field_name or field_id,
        "label": label_text,
        "required": (element.get('required') is not None or 
                    'required' in element.get('class', []) or
                    '*' in label_text),
        "placeholder": clean_text(element.get('placeholder', '')),
        "maxlength": element.get('maxlength', ''),
        "minlength": element.get('minlength', ''),
        "pattern": element.get('pattern', ''),
        "value": element.get('value', ''),
        "category": categorize_field(field_name, label_text)
    }
    
    # Handle select options
    if element.name == 'select':
        options = []
        for opt in element.find_all('option'):
            option_text = clean_text(opt.get_text())
            option_value = opt.get('value', option_text)
            if option_text:  # Skip empty options
                options.append({
                    "text": option_text,
                    "value": option_value
                })
        field_data['options'] = options
        
    # Handle radio buttons and checkboxes
    elif field_type in ['radio', 'checkbox']:
        field_data['checked'] = element.get('checked') is not None
        
    return field_data


def is_pdf_link(url: str) -> bool:
    """Check if URL points to a PDF file"""
    return bool(re.search(r'\.pdf(\?|$)', url, re.I))


def generate_filename(base_name: str, extension: str, counter: int) -> str:
    """Generate a unique filename"""
    return f"{base_name}_{counter}.{extension}"


def validate_url(url: str) -> bool:
    """Validate if URL is properly formatted"""
    try:
        result = urlparse(url)
        return all([result.scheme, result.netloc])
    except Exception:
        return False