import os
from io import BytesIO

try:
    from reportlab.pdfgen import canvas
    from reportlab.lib.pagesizes import letter
    from reportlab.lib.units import inch
except ImportError:
    # Graceful fallback if reportlab is not installed during local testing
    canvas = None

def generate_candidate_fit_brief(candidate_name: str, skills: str, job_description: str) -> BytesIO:
    """
    Generates a PDF Candidate-Role Fit Brief on the fly.
    This brief summarizes the match between the candidate's verified skills
    and the target job description.
    """
    buffer = BytesIO()
    
    if canvas is None:
        buffer.write(b"%PDF-Fallback\nReportLab not installed, sending raw text mock.")
        buffer.seek(0)
        return buffer

    c = canvas.Canvas(buffer, pagesize=letter)
    
    # Title
    c.setFont("Helvetica-Bold", 18)
    c.drawString(1 * inch, 10 * inch, "Candidate-Role Fit Brief")
    
    # Candidate Section
    c.setFont("Helvetica-Bold", 12)
    c.drawString(1 * inch, 9.5 * inch, f"Candidate: {candidate_name}")
    c.setFont("Helvetica", 12)
    c.drawString(1 * inch, 9.2 * inch, f"Verified Skills: {skills}")
    
    # Job Context
    c.setFont("Helvetica-Bold", 12)
    c.drawString(1 * inch, 8.7 * inch, "Job Description Match:")
    c.setFont("Helvetica", 10)
    
    textobject = c.beginText()
    textobject.setTextOrigin(1 * inch, 8.4 * inch)
    textobject.setFont("Helvetica", 10)
    
    # Simple text wrapping logic
    words = job_description.split()
    line = ""
    for word in words:
        if len(line) + len(word) > 80:
            textobject.textLine(line)
            line = word + " "
        else:
            line += word + " "
    if line:
        textobject.textLine(line)
        
    c.drawText(textobject)
    
    # Footer Statement
    c.setFont("Helvetica-Oblique", 10)
    c.drawString(1 * inch, 1 * inch, "This document was dynamically generated via the One-Tap Ecosystem.")
    
    c.showPage()
    c.save()
    
    buffer.seek(0)
    return buffer
