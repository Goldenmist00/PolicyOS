#!/usr/bin/env python3
"""
ACORD Student Challenge 2025 - Phase 3: RAG Pipeline
Retrieval-Augmented Generation system for pet insurance underwriting analysis
Uses Gemini LLM with FAISS vector store for intelligent field analysis
"""

import json
import os
import logging
from pathlib import Path
from typing import List, Dict, Any, Tuple
from datetime import datetime
import numpy as np

# Core dependencies
try:
    import faiss
    from sentence_transformers import SentenceTransformer
    import google.generativeai as genai
except ImportError as e:
    print(f"Missing required packages. Install with:")
    print("pip install faiss-cpu sentence-transformers google-generativeai")
    raise e

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ACORDRAGPipeline:
    """
    RAG Pipeline for ACORD Pet Insurance Data Analysis
    
    This class implements a complete RAG system that:
    1. Ingests pet insurance field data from master_schema_consolidated.json
    2. Creates vector embeddings using sentence transformers
    3. Stores embeddings in FAISS vector database
    4. Retrieves relevant context for queries
    5. Uses Gemini LLM to generate structured responses
    """
    
    def __init__(self, 
                 master_schema_path: str = "master_json_output/master_schema_consolidated.json",
                 embedding_model: str = "all-MiniLM-L6-v2",
                 gemini_api_key: str = None):
        """
        Initialize the RAG pipeline
        
        Args:
            master_schema_path: Path to the consolidated master schema
            embedding_model: Sentence transformer model for embeddings
            gemini_api_key: Google Gemini API key (or set GEMINI_API_KEY env var)
        """
        self.master_schema_path = Path(master_schema_path)
        self.embedding_model_name = embedding_model
        self.vector_store = None
        self.embeddings = None
        self.documents = []
        self.metadata = []
        
        # Initialize embedding model
        print("🔄 Loading embedding model...")
        self.embedding_model = SentenceTransformer(embedding_model)
        self.embedding_dim = self.embedding_model.get_sentence_embedding_dimension()
        print(f"✅ Loaded {embedding_model} (dimension: {self.embedding_dim})")
        
        # Load .env file if it exists
        self._load_env_file()
        
        # Initialize Gemini
        api_key = gemini_api_key or os.getenv('GEMINI_API_KEY')
        if not api_key:
            print("⚠️  Warning: No Gemini API key provided.")
            print("   Run 'python setup_gemini_api.py' to configure your API key.")
            print("   You can still use the retrieval functionality without LLM generation.")
            self.gemini_model = None
        else:
            try:
                genai.configure(api_key=api_key)
                
                # Try different model names
                model_names = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro']
                self.gemini_model = None
                
                for model_name in model_names:
                    try:
                        self.gemini_model = genai.GenerativeModel(model_name)
                        print(f"✅ Gemini LLM initialized with {model_name}")
                        break
                    except Exception:
                        continue
                
                if not self.gemini_model:
                    raise Exception("No available Gemini models found")
                    
            except Exception as e:
                print(f"❌ Error initializing Gemini: {e}")
                print("   Run 'python setup_gemini_api.py' to test your API key.")
                self.gemini_model = None
    
    def _load_env_file(self):
        """Load environment variables from .env file if it exists"""
        env_file = Path(".env")
        if env_file.exists():
            print("📂 Loading environment variables from .env file...")
            with open(env_file, 'r') as f:
                for line in f:
                    line = line.strip()
                    if line and '=' in line and not line.startswith('#'):
                        key, value = line.split('=', 1)
                        os.environ[key] = value
                        print(f"✅ Loaded {key}")
        else:
            print("⚠️  No .env file found")
    
    def ingest_data(self) -> None:
        """
        Load and flatten the master schema data into document chunks
        
        Each field becomes a document with rich metadata including:
        - Field name and description
        - Provider/insurer information
        - Form type and category
        - Regional coverage
        - Data type and requirements
        """
        print("📂 Loading master schema data...")
        
        if not self.master_schema_path.exists():
            raise FileNotFoundError(f"Master schema not found: {self.master_schema_path}")
        
        with open(self.master_schema_path, 'r', encoding='utf-8') as f:
            master_data = json.load(f)
        
        print("🔄 Flattening fields into document chunks...")
        
        documents = []
        metadata = []
        
        regions = master_data.get('regions', {})
        
        for region_name, region_data in regions.items():
            forms = region_data.get('forms', [])
            
            for form in forms:
                form_metadata = form.get('metadata', {})
                insurer = form_metadata.get('insurer', 'unknown')
                form_type = form_metadata.get('form_type', 'General Form')
                form_name = form_metadata.get('form_name', 'unknown')
                last_updated = form_metadata.get('last_updated', '')
                
                fields = form.get('fields', {})
                
                for field_name, field_data in fields.items():
                    # Create rich document text for embedding
                    description = field_data.get('description', '').strip()
                    data_type = field_data.get('datatype', 'string')
                    
                    field_metadata_obj = field_data.get('metadata', {})
                    category = field_metadata_obj.get('category', 'General')
                    required = field_metadata_obj.get('required', False)
                    
                    # Build comprehensive document text
                    doc_parts = [
                        f"Field: {field_name}",
                        f"Category: {category}",
                        f"Provider: {insurer}",
                        f"Region: {region_name}",
                        f"Form Type: {form_type}",
                        f"Data Type: {data_type}",
                        f"Required: {'Yes' if required else 'No'}"
                    ]
                    
                    if description:
                        doc_parts.append(f"Description: {description}")
                    
                    document_text = " | ".join(doc_parts)
                    documents.append(document_text)
                    
                    # Store rich metadata
                    metadata.append({
                        'field_name': field_name,
                        'description': description,
                        'category': category,
                        'provider': insurer,
                        'region': region_name,
                        'form_type': form_type,
                        'form_name': form_name,
                        'data_type': data_type,
                        'required': required,
                        'last_updated': last_updated,
                        'document_text': document_text
                    })
        
        self.documents = documents
        self.metadata = metadata
        
        print(f"✅ Ingested {len(documents)} field documents from {len(regions)} regions")
        
        # Log some statistics
        providers = set(meta['provider'] for meta in metadata)
        categories = set(meta['category'] for meta in metadata)
        
        print(f"📊 Data Statistics:")
        print(f"   • Providers: {len(providers)}")
        print(f"   • Categories: {len(categories)}")
        print(f"   • Regions: {len(regions)}")
        print(f"   • Total Fields: {len(documents)}")
    
    def build_vector_store(self) -> None:
        """
        Create embeddings and build FAISS vector store
        
        This function:
        1. Generates embeddings for all document chunks
        2. Creates a FAISS index for fast similarity search
        3. Stores the vector database for retrieval
        """
        if not self.documents:
            raise ValueError("No documents loaded. Call ingest_data() first.")
        
        print("🔄 Generating embeddings...")
        
        # Generate embeddings in batches for efficiency
        batch_size = 32
        all_embeddings = []
        
        for i in range(0, len(self.documents), batch_size):
            batch = self.documents[i:i + batch_size]
            batch_embeddings = self.embedding_model.encode(batch, show_progress_bar=True)
            all_embeddings.extend(batch_embeddings)
        
        self.embeddings = np.array(all_embeddings).astype('float32')
        
        print("🔄 Building FAISS vector store...")
        
        # Create FAISS index
        self.vector_store = faiss.IndexFlatIP(self.embedding_dim)  # Inner product for cosine similarity
        
        # Normalize embeddings for cosine similarity
        faiss.normalize_L2(self.embeddings)
        
        # Add embeddings to index
        self.vector_store.add(self.embeddings)
        
        print(f"✅ Vector store built with {self.vector_store.ntotal} embeddings")
    
    def retrieve_relevant_fields(self, query: str, top_k: int = 10) -> List[Dict[str, Any]]:
        """
        Retrieve top-k most relevant fields for a given query
        
        Args:
            query: Natural language query
            top_k: Number of top results to return
            
        Returns:
            List of relevant field metadata with similarity scores
        """
        if self.vector_store is None:
            raise ValueError("Vector store not built. Call build_vector_store() first.")
        
        # Generate query embedding
        query_embedding = self.embedding_model.encode([query])
        query_embedding = query_embedding.astype('float32')
        faiss.normalize_L2(query_embedding)
        
        # Search vector store
        similarities, indices = self.vector_store.search(query_embedding, top_k)
        
        # Prepare results
        results = []
        for i, (similarity, idx) in enumerate(zip(similarities[0], indices[0])):
            if idx < len(self.metadata):  # Ensure valid index
                result = self.metadata[idx].copy()
                result['similarity_score'] = float(similarity)
                result['rank'] = i + 1
                results.append(result)
        
        return results
    
    def query_llm_with_rag(self, query: str, top_k: int = 10) -> Dict[str, Any]:
        """
        Complete RAG pipeline: retrieve context and generate LLM response
        
        Args:
            query: Natural language query
            top_k: Number of context chunks to retrieve
            
        Returns:
            Dictionary containing query, retrieved context, and LLM response
        """
        print(f"🔍 Processing query: {query}")
        
        # Retrieve relevant context
        retrieved_fields = self.retrieve_relevant_fields(query, top_k)
        
        if not retrieved_fields:
            return {
                'query': query,
                'retrieved_context': [],
                'llm_response': "No relevant fields found for this query.",
                'timestamp': datetime.now().isoformat()
            }
        
        # Build context for LLM
        context_parts = []
        for i, field in enumerate(retrieved_fields, 1):
            context_part = f"""
Field {i}: {field['field_name']}
- Category: {field['category']}
- Provider: {field['provider']}
- Region: {field['region']}
- Description: {field['description']}
- Data Type: {field['data_type']}
- Required: {'Yes' if field['required'] else 'No'}
- Similarity Score: {field['similarity_score']:.3f}
"""
            context_parts.append(context_part.strip())
        
        context_text = "\n\n".join(context_parts)
        
        # Build prompt for Gemini
        prompt = f"""You are an expert insurance data analyst specializing in pet insurance underwriting forms. 

Based on the following retrieved field data from multiple insurance providers, answer the user's query. Be specific, structured, and analytical.

USER QUERY: {query}

RETRIEVED FIELD DATA:
{context_text}

INSTRUCTIONS:
1. Provide a comprehensive analysis based on the retrieved data
2. Use tables, bullet points, and structured formatting where appropriate
3. Highlight patterns, trends, and insights across providers
4. If there are gaps or missing information, explicitly mention them
5. Provide actionable recommendations when relevant
6. Format your response in clear Markdown

RESPONSE:"""

        # Generate LLM response
        llm_response = "LLM response not available (API key not configured)"
        
        if hasattr(self, 'gemini_model') and self.gemini_model is not None:
            try:
                print("🤖 Generating LLM response...")
                response = self.gemini_model.generate_content(prompt)
                llm_response = response.text
            except Exception as e:
                logger.error(f"Error generating LLM response: {e}")
                llm_response = f"Error generating response: {str(e)}"
        
        return {
            'query': query,
            'retrieved_context': retrieved_fields,
            'context_text': context_text,
            'llm_response': llm_response,
            'timestamp': datetime.now().isoformat(),
            'num_retrieved': len(retrieved_fields)
        }
    
    def save_vector_store(self, path: str = "rag_vector_store") -> None:
        """Save the vector store and metadata to disk"""
        if self.vector_store is None:
            raise ValueError("No vector store to save")
        
        store_path = Path(path)
        store_path.mkdir(exist_ok=True)
        
        # Save FAISS index
        faiss.write_index(self.vector_store, str(store_path / "faiss_index.bin"))
        
        # Save metadata
        with open(store_path / "metadata.json", 'w', encoding='utf-8') as f:
            json.dump(self.metadata, f, indent=2, ensure_ascii=False)
        
        # Save documents
        with open(store_path / "documents.json", 'w', encoding='utf-8') as f:
            json.dump(self.documents, f, indent=2, ensure_ascii=False)
        
        print(f"✅ Vector store saved to {store_path}")
    
    def load_vector_store(self, path: str = "rag_vector_store") -> None:
        """Load the vector store and metadata from disk"""
        store_path = Path(path)
        
        if not store_path.exists():
            raise FileNotFoundError(f"Vector store not found: {store_path}")
        
        # Load FAISS index
        self.vector_store = faiss.read_index(str(store_path / "faiss_index.bin"))
        
        # Load metadata
        with open(store_path / "metadata.json", 'r', encoding='utf-8') as f:
            self.metadata = json.load(f)
        
        # Load documents
        with open(store_path / "documents.json", 'r', encoding='utf-8') as f:
            self.documents = json.load(f)
        
        print(f"✅ Vector store loaded from {store_path}")



def main():
    """
    Main execution function for the RAG pipeline
    """
    print("🚀 ACORD STUDENT CHALLENGE 2025 - PHASE 3: RAG PIPELINE")
    print("="*70)
    
    try:
        # Initialize RAG pipeline
        rag = ACORDRAGPipeline()
        
        # Check if vector store exists and has files
        vector_store_path = Path("rag_vector_store")
        faiss_index_path = vector_store_path / "faiss_index.bin"
        
        if faiss_index_path.exists():
            print("📂 Found existing vector store, loading...")
            rag.load_vector_store()
        else:
            print("🔄 Building new vector store...")
            
            # Step 1: Ingest data
            rag.ingest_data()
            
            # Step 2: Build vector store
            rag.build_vector_store()
            
            # Step 3: Save vector store for future use
            rag.save_vector_store()
        
        # Interactive mode
        print(f"\n🎯 RAG PIPELINE READY")
        print("="*40)
        print("Enter your queries (type 'quit' to exit):")
        
        while True:
            try:
                user_query = input("\n💬 Query: ").strip()
                
                if user_query.lower() in ['quit', 'exit', 'q']:
                    break
                
                if not user_query:
                    continue
                
                result = rag.query_llm_with_rag(user_query)
                
                print(f"\n📊 Top Retrieved Fields:")
                for field in result['retrieved_context'][:3]:
                    print(f"• {field['field_name']} ({field['provider']}) - {field['similarity_score']:.3f}")
                
                print(f"\n🤖 Response:")
                print(result['llm_response'])
                
            except KeyboardInterrupt:
                break
            except Exception as e:
                print(f"❌ Error: {e}")
        
        print("\n👋 RAG Pipeline session ended.")
        
    except Exception as e:
        logger.error(f"Pipeline error: {e}")
        raise

if __name__ == "__main__":
    main()