from fastapi import FastAPI, Depends, HTTPException, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session
from typing import Optional
import uuid
import os
import shutil
from datetime import datetime, timezone

from database import get_db, engine
import models
from firebase_auth import verify_token

# Ensure an uploads directory exists
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Create database tables on startup
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="OneTapJobs API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ApplyRequest(BaseModel):
    job_id: str

@app.get("/")
def root():
    return {"status": "ok", "message": "OneTapJobs API running"}

@app.get("/jobs")
def get_jobs(db: Session = Depends(get_db)):
    jobs = db.query(models.Job).filter(models.Job.is_active == True).all()
    if not jobs:
        # Fallback to demo data if the database is empty so the frontend works
        return [
            { "id": "1", "title": "Senior Frontend Engineer", "company": "Linear", "logo": "🔵", "type": "Remote", "badge": "hot", "salary": "₹40–55 LPA", "skills": ["React", "TypeScript", "CSS", "GraphQL"], "days": 1 },
            { "id": "2", "title": "Backend Engineer — Python", "company": "Razorpay", "logo": "🟠", "type": "Full-time · Bengaluru", "badge": "new", "salary": "₹30–45 LPA", "skills": ["Python", "FastAPI", "PostgreSQL", "Redis"], "days": 2 },
            { "id": "3", "title": "Full Stack Developer", "company": "Notion", "logo": "⬛", "type": "Remote", "badge": "new", "salary": "₹35–50 LPA", "skills": ["React", "Node.js", "TypeScript", "MongoDB"], "days": 1 },
            { "id": "4", "title": "DevOps / Platform Engineer", "company": "Cloudflare", "logo": "🟡", "type": "Remote · Hybrid", "badge": "", "salary": "₹45–60 LPA", "skills": ["Docker", "Kubernetes", "AWS", "Terraform"], "days": 3 },
            { "id": "5", "title": "ML Engineer", "company": "Anthropic", "logo": "🟤", "type": "Remote", "badge": "hot", "salary": "₹60–90 LPA", "skills": ["PyTorch", "Python", "Transformers", "CUDA"], "days": 0 },
            { "id": "6", "title": "Product Designer", "company": "Figma", "logo": "🟣", "type": "Full-time · SF / Remote", "badge": "", "salary": "$150–180k", "skills": ["Figma", "Prototyping", "Design Systems", "Research"], "days": 4 }
        ]
        
    # Map real database jobs to the format expected by the frontend UI
    return [
        {
            "id": job.id,
            "title": job.title,
            "company": job.company,
            "logo": job.company_logo_url or "💼",
            "type": job.location or job.job_type.value,
            "badge": "new",
            "salary": f"{job.salary_min}-{job.salary_max} {job.salary_currency}" if job.salary_min else "Competitive",
            "skills": job.tags or [],
            "days": (datetime.now(timezone.utc) - job.posted_at.replace(tzinfo=timezone.utc)).days if job.posted_at else 0
        }
        for job in jobs
    ]

@app.post("/jobs/{job_id}/apply")
def apply_job(job_id: str, req: ApplyRequest, token_data: dict = Depends(verify_token), db: Session = Depends(get_db)):
    firebase_uid = token_data.get("uid")
    
    # Find the user's profile to link the application
    profile = db.query(models.UserProfile).filter(models.UserProfile.firebase_uid == firebase_uid).first()
    if not profile:
        raise HTTPException(status_code=400, detail="Profile not found. Please upload a resume first.")

    application = models.Application(
        candidate_id=profile.id,
        job_id=job_id,
        match_score=85,
        vault_token_hash=str(uuid.uuid4())
    )
    db.add(application)
    db.commit()

    return {"status": "success", "match_score": 85}

@app.get("/applications")
def get_applications(db: Session = Depends(get_db)):
    return db.query(models.Application).all()

@app.get("/recruiter/applications")
def get_recruiter_applications(db: Session = Depends(get_db)):
    return db.query(models.Application).all()

@app.post("/upload_resume")
async def upload_resume(file: UploadFile = File(...), token_data: dict = Depends(verify_token), db: Session = Depends(get_db)):
    firebase_uid = token_data.get("uid")

    # 1. Save the uploaded file locally
    file_ext = os.path.splitext(file.filename)[1] if file.filename else ".pdf"
    unique_filename = f"{uuid.uuid4()}{file_ext}"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # 2. Run your AI parser on the saved file (Simulated here)
    extracted_skills = ["Python", "React", "FastAPI", "PostgreSQL", "Docker", "AWS", "TypeScript"]
    trust_score = 87

    # 3. Check if the UserProfile already exists for this user
    profile = db.query(models.UserProfile).filter(models.UserProfile.firebase_uid == firebase_uid).first()
    
    # 4. Update or Create the profile using the correct model fields
    if profile:
        profile.resume_file_path = file_path
        profile.resume_original_filename = file.filename
        profile.resume_uploaded_at = datetime.now(timezone.utc)
        profile.skills = extracted_skills
        profile.trust_score = trust_score
    else:
        profile = models.UserProfile(
            firebase_uid=firebase_uid,
            resume_file_path=file_path,
            resume_original_filename=file.filename,
            resume_uploaded_at=datetime.now(timezone.utc),
            skills=extracted_skills,
            trust_score=trust_score
        )
        db.add(profile)
    
    # 5. Commit changes to the database
    db.commit()

    return {
        "status": "success",
        "filename": file.filename,
        "message": f"Resume parsed — {len(extracted_skills)} skills extracted",
        "trust_score": trust_score
    }

@app.get("/profile")
def get_profile(db: Session = Depends(get_db)):
    # Mock profile response; normally fetch via user's session ID
    return {
        "trust_score": 87, 
        "skills": ["Python", "React", "FastAPI", "PostgreSQL", "Docker", "AWS", "TypeScript"]
    }