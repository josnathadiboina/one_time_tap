def get_skills_score(user_skills: str, job_skills: str) -> float:
    if not job_skills: return 100.0
    if not user_skills: return 0.0
    
    u_skills = [s.strip().lower() for s in user_skills.split(",")]
    j_skills = [s.strip().lower() for s in job_skills.split(",")]
    
    if not j_skills: return 100.0
    
    matches = len(set(u_skills) & set(j_skills))
    return (matches / len(j_skills)) * 100

def get_profile_score(user) -> float:
    # We expect 3 core fields: Name/Email proxy, Skills, Experience
    fields = [user.email, getattr(user, 'skills', None), getattr(user, 'experience_years', None)]
    filled = sum(1 for f in fields if f)
    # Give credit for the baseline auto-generated fields
    return min((filled / 3) * 100 + 33.3, 100.0)

def get_experience_score(exp_years: int) -> float:
    if not exp_years: return 30.0
    if exp_years <= 2: return 60.0
    if exp_years <= 5: return 80.0
    return 100.0

def get_verification_score(user) -> float:
    score = 0
    if user.email: score += 50
    if getattr(user, 'biometric_verified', False): score += 50
    return float(score)

def get_activity_score(user) -> float:
    # Static mock for activity scoring (Medium)
    return 80.0

def calculate_trust_score(user, job):
    # Retrieve user specific strings or fallback
    u_skills = getattr(user, 'skills', "React, TypeScript, Python")
    j_skills = getattr(job, 'required_skills', "")
    
    skills_match = get_skills_score(u_skills, j_skills)
    completeness = get_profile_score(user)
    experience = get_experience_score(getattr(user, 'experience_years', 3))
    verification = get_verification_score(user)
    activity = get_activity_score(user)

    total_score = (
        skills_match * 0.4 +
        completeness * 0.2 +
        experience * 0.2 +
        verification * 0.1 +
        activity * 0.1
    )

    return {
        "total": round(total_score),
        "breakdown": {
            "skills_match": round(skills_match),
            "profile_completeness": round(completeness),
            "experience": round(experience),
            "verification": round(verification),
            "activity": round(activity)
        }
    }
