import fitz
import glob
import os

pdfs = glob.glob(r"c:\Users\user\Documents\7Wonders\*.pdf")

with open(r"c:\Users\user\Documents\7Wonders\pdf_dump_all.txt", "w", encoding="utf-8") as out:
    for pdf in pdfs:
        out.write(f"\n{'='*50}\n")
        out.write(f"FILE: {os.path.basename(pdf)}\n")
        out.write(f"{'='*50}\n")
        try:
            doc = fitz.open(pdf)
            for i, page in enumerate(doc):
                out.write(f"--- PAGE {i+1} ---\n")
                out.write(page.get_text("text") + "\n")
        except Exception as e:
            out.write(f"Error reading {pdf}: {e}\n")
