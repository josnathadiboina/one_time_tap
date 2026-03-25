"""
Database Models for One Tap Jobs
=================================
Three core domains:
  1. UserProfile   — candidate identity + resume storage
  2. Job           — employer-posted listings
  3. Application   — the join between a candidate and a job, with vault access
"""
import uuid
from datetime import datetime, timezone
from typing import Optional, List

from sqlalchemy import (
    String, Text, Integer, Float, Boolean,
    DateTime, ForeignKey, JSON, Enum as SAEnum
)
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum

from database import Base


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


def _new_uuid() -> str:
    return str(uuid.uuid4())


# ---------------------------------------------------------------------------
# Enumerations
# ---------------------------------------------------------------------------

class ApplicationStatus(str, enum.Enum):
    PENDING   = "pending"
    REVIEWED  = "reviewed"
    SHORTLISTED = "shortlisted"
    REJECTED  = "rejected"
    HIRED     = "hired"


class JobType(str, enum.Enum):
    FULL_TIME  = "full_time"
    PART_TIME  = "part_time"
    CONTRACT   = "contract"
    INTERNSHIP = "internship"
    FREELANCE  = "freelance"


# ---------------------------------------------------------------------------
# UserProfile
# ---------------------------------------------------------------------------

class UserProfile(Base):
    """
    One row per authenticated user (Firebase UID is the natural key).
    Stores the candidate's resume metadata, extracted skills, and experience.
    The actual file is stored on disk/cloud; only the path lives here.
    """
    __tablename__ = "user_profiles"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_uuid)

    # Firebase UID — comes from the verified ID token
    firebase_uid: Mapped[str] = mapped_column(String(128), unique=True, nullable=False, index=True)

    # Basic profile info (populated from Firebase token or user input)
    email: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    display_name: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    phone: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    avatar_url: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)

    # Resume
    resume_file_path: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    resume_original_filename: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    resume_uploaded_at: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)

    # AI-parsed resume data
    resume_text: Mapped[Optional[str]] = mapped_column(Text, nullable=True)          # raw extracted text
    skills: Mapped[Optional[List]] = mapped_column(JSON, nullable=True, default=list) # ["Python", "React", ...]
    experience_years: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    current_title: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    summary: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    education: Mapped[Optional[List]] = mapped_column(JSON, nullable=True, default=list)
    work_history: Mapped[Optional[List]] = mapped_column(JSON, nullable=True, default=list)

    # Trust score (0-100) — computed from profile completeness + verification
    trust_score: Mapped[int] = mapped_column(Integer, default=0)

    created_at: Mapped[datetime] = mapped_column(DateTime, default=_utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=_utcnow, onupdate=_utcnow)

    # Relationships
    applications: Mapped[List["Application"]] = relationship(
        "Application", back_populates="candidate", cascade="all, delete-orphan"
    )


# ---------------------------------------------------------------------------
# Job
# ---------------------------------------------------------------------------

class Job(Base):
    """
    A job listing posted by an employer.
    In production this would link to a Company/Employer model.
    """
    __tablename__ = "jobs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_uuid)

    title: Mapped[str] = mapped_column(String(255), nullable=False)
    company: Mapped[str] = mapped_column(String(255), nullable=False)
    company_logo_url: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    location: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    remote: Mapped[bool] = mapped_column(Boolean, default=False)

    job_type: Mapped[JobType] = mapped_column(
        SAEnum(JobType), default=JobType.FULL_TIME, nullable=False
    )

    description: Mapped[str] = mapped_column(Text, nullable=False)
    requirements: Mapped[Optional[List]] = mapped_column(JSON, nullable=True, default=list)
    benefits: Mapped[Optional[List]] = mapped_column(JSON, nullable=True, default=list)

    salary_min: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    salary_max: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    salary_currency: Mapped[str] = mapped_column(String(10), default="USD")

    tags: Mapped[Optional[List]] = mapped_column(JSON, nullable=True, default=list)

    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    posted_at: Mapped[datetime] = mapped_column(DateTime, default=_utcnow)
    expires_at: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)

    # Relationships
    applications: Mapped[List["Application"]] = relationship(
        "Application", back_populates="job", cascade="all, delete-orphan"
    )


# ---------------------------------------------------------------------------
# Application
# ---------------------------------------------------------------------------

class Application(Base):
    """
    The join table between a candidate and a job listing.
    Each row represents one "One Tap Apply" action.
    Includes the Vault token used by recruiters to access candidate data.
    """
    __tablename__ = "applications"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_uuid)

    candidate_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("user_profiles.id"), nullable=False, index=True
    )
    job_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("jobs.id"), nullable=False, index=True
    )

    status: Mapped[ApplicationStatus] = mapped_column(
        SAEnum(ApplicationStatus), default=ApplicationStatus.PENDING, nullable=False
    )

    # Snapshot of the candidate's profile at the time of application
    # (so profile updates don't retroactively change old applications)
    profile_snapshot: Mapped[Optional[dict]] = mapped_column(JSON, nullable=True)

    # AI match score (0-100) — how well the candidate matches the job
    match_score: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)

    # Vault access for recruiters
    vault_token_hash: Mapped[Optional[str]] = mapped_column(String(64), nullable=True, unique=True, index=True)
    vault_token_expires_at: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    vault_accessed_at: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    vault_access_count: Mapped[int] = mapped_column(Integer, default=0)

    # Candidate notes / cover letter (optional, captured during apply flow)
    cover_note: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    applied_at: Mapped[datetime] = mapped_column(DateTime, default=_utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=_utcnow, onupdate=_utcnow)

    # Relationships
    candidate: Mapped["UserProfile"] = relationship("UserProfile", back_populates="applications")
    job: Mapped["Job"] = relationship("Job", back_populates="applications")