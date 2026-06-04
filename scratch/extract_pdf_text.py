import os
import sys
from pypdf import PdfReader

pdf_path = "/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/c9c72d01-5287-4c52-813c-c3142ccb96c5/.tempmediaStorage/8833f51a36b1e7a2.pdf"
output_txt = "/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/extracted_guide_text.txt"

if not os.path.exists(pdf_path):
    print("❌ PDF path not found.")
    sys.exit(1)

try:
    reader = PdfReader(pdf_path)
    print(f"📖 PDF Pages: {len(reader.pages)}")
    
    with open(output_txt, 'w', encoding='utf-8') as f:
        for idx, page in enumerate(reader.pages):
            text = page.extract_text()
            f.write(f"\n--- PAGE {idx + 1} ---\n")
            f.write(text)
            
    print(f"✅ Text extracted successfully to: {output_txt}")
except Exception as e:
    print(f"❌ Error extracting PDF: {e}")
    sys.exit(1)
