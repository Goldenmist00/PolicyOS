#!/usr/bin/env python3
"""
Configuration settings for Nationwide Pet Insurance Scraper
"""

# Scraping Configuration
SCRAPING_CONFIG = {
    "base_url": "https://www.petinsurance.com",
    "starting_urls": [
        "https://www.petinsurance.com/pet-insurance/",
        "https://www.petinsurance.com/all-products/",
        "https://www.petinsurance.com/claims",
        "https://www.petinsurance.com/get-quote"
    ],
    "max_pages": 50,
    "delay_between_requests": 1.0,  # seconds
    "timeout": 30,  # seconds
    "headless": True
}

# Form Field Categories
FIELD_CATEGORIES = {
    "pet_info": [
        "pet", "animal", "breed", "age", "weight", "species", 
        "dog", "cat", "bird", "exotic", "gender", "spayed", "neutered"
    ],
    "owner_info": [
        "owner", "customer", "policyholder", "first", "last", 
        "name", "title", "prefix", "suffix"
    ],
    "medical_info": [
        "medical", "health", "condition", "vet", "treatment", 
        "illness", "injury", "medication", "surgery", "diagnosis"
    ],
    "coverage_info": [
        "coverage", "deductible", "premium", "plan", "policy", 
        "limit", "benefit", "reimbursement", "copay"
    ],
    "contact_info": [
        "email", "phone", "address", "zip", "contact", "city", 
        "state", "postal", "mobile", "telephone"
    ]
}

# Relevant URL Keywords
RELEVANT_KEYWORDS = [
    "form", "quote", "application", "claim", "contact",
    "product", "policy", "coverage", "pet-insurance",
    "all-products", "claims", "get-quote", "apply",
    "enroll", "signup", "register"
]

# Form Types
FORM_TYPES = {
    "quote": ["quote", "estimate", "pricing"],
    "application": ["application", "apply", "enroll", "signup"],
    "claim": ["claim", "submit", "file"],
    "contact": ["contact", "support", "help"],
    "general": []  # fallback
}

# Pet Types
PET_TYPES = ["dog", "cat", "bird", "exotic", "rabbit", "ferret"]

# File Paths
PATHS = {
    "data_dir": "data",
    "html_forms": "data/html_forms",
    "pdf_forms": "data/pdf_forms",
    "json_output": "data/json_output",
    "log_file": "data/json_output/nationwide_scraper.log",
    "output_file": "data/json_output/nationwide_forms.json"
}

# Browser Configuration
BROWSER_CONFIG = {
    "user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "viewport": {"width": 1920, "height": 1080},
    "extra_http_headers": {
        "Accept-Language": "en-US,en;q=0.9"
    }
}