from fastapi import APIRouter
from app.api.v1.endpoints import providers, standard_fields, auth

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(providers.router, prefix="/providers", tags=["providers"])
api_router.include_router(standard_fields.router, prefix="/standard-fields", tags=["standard-fields"])
