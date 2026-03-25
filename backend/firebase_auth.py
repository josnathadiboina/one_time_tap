import os
import logging

logger = logging.getLogger(__name__)

# Very basic mock for development speed. In production: use firebase_admin.auth.verify_id_token()
from fastapi import Request, HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

security = HTTPBearer()

async def verify_token(credentials: HTTPAuthorizationCredentials = Security(security)):
    """
    Mock verification. Returns generic UID for testing.
    """
    token = credentials.credentials
    # For demo without real keys, we just assume the token is valid and use it as ID.
    return {"uid": f"mock-{token}", "email": None}
