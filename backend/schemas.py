from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
import enum

class VerificationStatus(str, enum.Enum):
    UNVERIFIED = "UNVERIFIED"
    BIOMETRIC_MATCHED = "BIOMETRIC_MATCHED"
    DOCUMENT_VERIFIED = "DOCUMENT_VERIFIED"


class UserBase(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone_number: Optional[str] = None
    profile_image: Optional[str] = None
    skills: Optional[str] = None
    experience_years: int = 0

class UserSync(UserBase):
    firebase_uid: str
    country: Optional[str] = None

class User(UserBase):
    id: int
    firebase_uid: str
    country: Optional[str] = None
    user_type: Optional[str] = None
    data_source: Optional[str] = None
    trust_score: int = 0
    biometric_verified: bool = False
    created_at: datetime

    class Config:
        from_attributes = True

class TokenData(BaseModel):
    uid: str
    email: Optional[str] = None


# --- JOB APPLY SCHEMAS ---

class ProfileBase(BaseModel):
    skills: Optional[str] = None
    education: Optional[str] = None
    experience: Optional[str] = None
    resume_url: Optional[str] = None

class ProfileCreate(ProfileBase):
    pass

class Profile(ProfileBase):
    id: int
    user_id: int
    created_at: datetime
    class Config:
        from_attributes = True


class JobBase(BaseModel):
    title: str
    company: str
    location: str
    description: str
    required_skills: str
    domain: Optional[str] = None

class JobCreate(JobBase):
    pass

class Job(JobBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True


class ApplicationBase(BaseModel):
    status: str = "Applied"

class ApplicationCreate(ApplicationBase):
    job_id: int

class Application(ApplicationBase):
    id: int
    user_id: int
    job_id: int
    created_at: datetime
    class Config:
        from_attributes = True
