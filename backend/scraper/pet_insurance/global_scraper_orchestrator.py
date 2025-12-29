#!/usr/bin/env python3
"""
Global Pet Insurance Scraper Orchestrator
Manages scraping across all 6 regions and consolidates data
"""

import asyncio
import json
import logging
from datetime import datetime
from pathlib import Path
from typing import Dict, List

import aiofiles
from regional_scraper import RegionalScraper


class GlobalScraperOrchestrator:
    def __init__(self):
        self.regions = ['AF', 'APAC', 'CA', 'EU', 'NA', 'SA']
        self.setup_directories()
        self.setup_logging()
        
        self.all_regional_data = {}
        self.consolidated_forms = []
        
    def setup_directories(self):
        """Create global output directories"""
        self.global_output_dir = Path("global_output")
        self.global_output_dir.mkdir(exist_ok=True)
        
    def setup_logging(self):
        """Setup global logging"""
        log_file = self.global_output_dir / "global_scraper.log"
        logging.basicConfig(
            level=logging.INFO,
            format='%(asctime)s - %(levelname)s - %(message)s',
            handlers=[
                logging.FileHandler(log_file),
                logging.StreamHandler()
            ]
        )
        self.logger = logging.getLogger("global_orchestrator")
        
    async def scrape_region_batch(self, regions: List[str], batch_size: int = 2):
        """Scrape regions in batches to manage resources"""
        results = {}
        
        for i in range(0, len(regions), batch_size):
            batch = regions[i:i + batch_size]
            self.logger.info(f"Processing batch: {', '.join(batch)}")
            
            # Create scrapers for this batch
            scrapers = [RegionalScraper(region) for region in batch]
            
            # Run scrapers concurrently
            tasks = [scraper.scrape_region() for scraper in scrapers]
            batch_results = await asyncio.gather(*tasks, return_exceptions=True)
            
            # Process results
            for region, result in zip(batch, batch_results):
                if isinstance(result, Exception):
                    self.logger.error(f"Error in {region}: {result}")
                    results[region] = []
                else:
                    results[region] = result
                    self.logger.info(f"✅ {region}: {len(result)} forms collected")
                    
            # Small delay between batches
            await asyncio.sleep(5)
            
        return results
        
    async def scrape_all_regions(self):
        """Scrape all regions"""
        self.logger.info("🌍 Starting global pet insurance scraping across all regions")
        
        # Scrape in batches to be respectful to servers
        self.all_regional_data = await self.scrape_region_batch(self.regions, batch_size=2)
        
        # Consolidate all forms
        for region, forms in self.all_regional_data.items():
            self.consolidated_forms.extend(forms)
            
        self.logger.info(f"🎯 Global scraping complete: {len(self.consolidated_forms)} total forms")
        
        # Save consolidated data
        await self.save_consolidated_data()
        
        return self.all_regional_data
        
    async def save_consolidated_data(self):
        """Save consolidated data in enterprise format"""
        
        # Create master schema matching final folder format
        master_schema = {
            "metadata": {
                "total_regions": len(self.regions),
                "total_forms": len(self.consolidated_forms),
                "generated_at": datetime.now().isoformat(),
                "codeset_version": "1.0"
            },
            "regions": {}
        }
        
        # Add regional data
        for region, forms in self.all_regional_data.items():
            master_schema["regions"][region] = {
                "metadata": {
                    "region": region,
                    "total_forms": len(forms),
                    "generated_at": datetime.now().isoformat(),
                    "codeset_version": "1.0"
                },
                "forms": forms
            }
            
        # Save master schema
        master_file = self.global_output_dir / "master_schema_global.json"
        async with aiofiles.open(master_file, 'w') as f:
            await f.write(json.dumps(master_schema, indent=2))
            
        # Save individual regional schemas
        for region, forms in self.all_regional_data.items():
            regional_schema = {
                "metadata": {
                    "region": region,
                    "total_forms": len(forms),
                    "generated_at": datetime.now().isoformat(),
                    "codeset_version": "1.0"
                },
                "forms": forms
            }
            
            regional_file = self.global_output_dir / f"master_schema_{region}.json"
            async with aiofiles.open(regional_file, 'w') as f:
                await f.write(json.dumps(regional_schema, indent=2))
                
        # Create consolidated forms list
        consolidated_file = self.global_output_dir / "all_forms_consolidated.json"
        consolidated_data = {
            "metadata": {
                "total_forms": len(self.consolidated_forms),
                "regions_included": list(self.all_regional_data.keys()),
                "generated_at": datetime.now().isoformat()
            },
            "forms": self.consolidated_forms
        }
        
        async with aiofiles.open(consolidated_file, 'w') as f:
            await f.write(json.dumps(consolidated_data, indent=2))
            
        self.logger.info(f"💾 Saved consolidated data:")
        self.logger.info(f"  • Master schema: {master_file}")
        self.logger.info(f"  • Regional schemas: {len(self.regions)} files")
        self.logger.info(f"  • Consolidated forms: {consolidated_file}")
        
    def generate_summary_report(self):
        """Generate summary report"""
        report = {
            "global_summary": {
                "total_regions_scraped": len(self.all_regional_data),
                "total_forms_collected": len(self.consolidated_forms),
                "scraping_timestamp": datetime.now().isoformat()
            },
            "regional_breakdown": {},
            "insurer_analysis": {},
            "form_type_analysis": {}
        }
        
        # Regional breakdown
        for region, forms in self.all_regional_data.items():
            insurers = set()
            form_types = {}
            
            for form in forms:
                insurer = form['metadata']['insurer']
                form_type = form['metadata']['form_type']
                
                insurers.add(insurer)
                form_types[form_type] = form_types.get(form_type, 0) + 1
                
            report["regional_breakdown"][region] = {
                "forms_count": len(forms),
                "insurers_count": len(insurers),
                "insurers": list(insurers),
                "form_types": form_types
            }
            
        # Global insurer analysis
        all_insurers = {}
        all_form_types = {}
        
        for form in self.consolidated_forms:
            insurer = form['metadata']['insurer']
            form_type = form['metadata']['form_type']
            region = form['metadata']['region']
            
            if insurer not in all_insurers:
                all_insurers[insurer] = {"regions": set(), "forms": 0}
            all_insurers[insurer]["regions"].add(region)
            all_insurers[insurer]["forms"] += 1
            
            all_form_types[form_type] = all_form_types.get(form_type, 0) + 1
            
        # Convert sets to lists for JSON serialization
        for insurer_data in all_insurers.values():
            insurer_data["regions"] = list(insurer_data["regions"])
            
        report["insurer_analysis"] = all_insurers
        report["form_type_analysis"] = all_form_types
        
        return report
        
    async def save_summary_report(self):
        """Save summary report"""
        report = self.generate_summary_report()
        
        report_file = self.global_output_dir / "global_scraping_report.json"
        async with aiofiles.open(report_file, 'w') as f:
            await f.write(json.dumps(report, indent=2))
            
        self.logger.info(f"📊 Summary report saved: {report_file}")
        
        # Print summary to console
        print(f"\n🌍 GLOBAL SCRAPING SUMMARY")
        print(f"=" * 60)
        print(f"Total regions: {report['global_summary']['total_regions_scraped']}")
        print(f"Total forms: {report['global_summary']['total_forms_collected']}")
        print()
        
        print(f"📊 Regional Breakdown:")
        for region, data in report["regional_breakdown"].items():
            print(f"  {region}: {data['forms_count']} forms, {data['insurers_count']} insurers")
            
        print(f"\n🏢 Top Insurers:")
        sorted_insurers = sorted(report["insurer_analysis"].items(), 
                               key=lambda x: x[1]["forms"], reverse=True)
        for insurer, data in sorted_insurers[:10]:
            regions_str = ", ".join(data["regions"])
            print(f"  {insurer}: {data['forms']} forms across {regions_str}")
            
        print(f"\n📋 Form Types:")
        for form_type, count in sorted(report["form_type_analysis"].items(), 
                                     key=lambda x: x[1], reverse=True):
            print(f"  {form_type}: {count} forms")


async def main():
    """Main orchestrator execution"""
    orchestrator = GlobalScraperOrchestrator()
    
    print("🚀 Starting Global Pet Insurance Scraper")
    print("🌍 Targeting 6 regions: AF, APAC, CA, EU, NA, SA")
    print("⏱️  This may take 15-30 minutes depending on website response times")
    print()
    
    # Run global scraping
    await orchestrator.scrape_all_regions()
    
    # Generate and save summary report
    await orchestrator.save_summary_report()
    
    print(f"\n✅ Global scraping complete!")
    print(f"📁 Check 'global_output' folder for results")
    print(f"📁 Check individual 'regional_output_*' folders for detailed data")


if __name__ == "__main__":
    asyncio.run(main())