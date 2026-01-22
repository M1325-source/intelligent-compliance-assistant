from fastapi import FastAPI, UploadFile, File
from pdfplumber import open as open_pdf
from PIL import Image
import pytesseract
import io

app = FastAPI()

@app.post("/extract")
async def extract_text(file: UploadFile = File(...)):
    if file.filename.endswith(".pdf"):
        with open_pdf(file.file) as pdf:
            text = "\n".join(page.extract_text() for page in pdf.pages)
    else:
        img = Image.open(io.BytesIO(await file.read()))
        text = pytesseract.image_to_string(img)

    return {
        "filename": file.filename,
        "text": text
    }

@app.get("/health")
def health():
    return {"status": "AI service running"}
