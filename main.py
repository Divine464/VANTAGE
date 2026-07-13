import os
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from matcher import analyze_match

app = FastAPI(title="Vantage API")

# Enable CORS for local testing
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MatchRequest(BaseModel):
    cv_text: str
    jd_text: str

@app.post("/api/match")
def match_cv_to_job(request: MatchRequest):
    cv = request.cv_text.strip()
    jd = request.jd_text.strip()
    
    if not cv or not jd:
        raise HTTPException(
            status_code=400, 
            detail="Both CV text and Job Description text must be provided."
        )
        
    try:
        results = analyze_match(cv, jd)
        return results
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"An error occurred during analysis: {str(e)}"
        )

@app.post("/api/parse-document")
def parse_document(file: UploadFile = File(...)):
    filename = file.filename.lower()
    if not filename.endswith((".pdf", ".txt")):
        raise HTTPException(status_code=400, detail="Unsupported file format. Please upload PDF or TXT.")
    
    try:
        if filename.endswith(".txt"):
            content = file.file.read().decode("utf-8", errors="ignore")
            return {"text": content}
        elif filename.endswith(".pdf"):
            import pypdf
            reader = pypdf.PdfReader(file.file)
            text = ""
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
            return {"text": text.strip()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse document: {str(e)}")

# Mount static files
app.mount("/", StaticFiles(directory="static", html=True), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8002, reload=True)
