import sys
import os

try:
    import pypdf
    print("pypdf available")
except ImportError:
    print("pypdf not available")
    
try:
    import urllib.request
    # Let's write a simple script to read PDF structure or print size
    pdf_path = "/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/c9c72d01-5287-4c52-813c-c3142ccb96c5/.tempmediaStorage/8833f51a36b1e7a2.pdf"
    if os.path.exists(pdf_path):
        print(f"PDF exists: {os.path.getsize(pdf_path)} bytes")
    else:
        print("PDF does not exist")
except Exception as e:
    print(f"Error: {e}")
