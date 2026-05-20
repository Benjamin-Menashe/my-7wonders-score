import PyPDF2
import glob
import os

pdf_files = [
    "base_rules.pdf", 
    "Cities_rules.pdf", 
    "edifice_rules.pdf", 
    "list_of_cards_and_chains.pdf",
    "effect_descriptions_1.pdf",
    "description_of_effects_2.pdf",
    "description_of_effects_3.pdf"
]

for pdf_file in pdf_files:
    print(f"--- Extracting {pdf_file} ---")
    if not os.path.exists(pdf_file):
        print("File not found")
        continue
    try:
        reader = PyPDF2.PdfReader(pdf_file)
        # Just extract first 2 pages to get a sense
        num_pages = min(2, len(reader.pages))
        for i in range(num_pages):
            page = reader.pages[i]
            print(f"Page {i+1}:\n", page.extract_text()[:500])
    except Exception as e:
        print(f"Error: {e}")
    print("\n")
