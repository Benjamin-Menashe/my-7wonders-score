import fitz
import os
import glob

# Ensure output directory exists
out_dir = r"c:\Users\user\Documents\7Wonders\wonderscore\public\help-images"
os.makedirs(out_dir, exist_ok=True)

# List of PDFs in root
pdfs = glob.glob(r"c:\Users\user\Documents\7Wonders\*.pdf")

for pdf_path in pdfs:
    pdf_name = os.path.basename(pdf_path).replace(".pdf", "")
    print(f"Processing {pdf_name}...")
    doc = fitz.open(pdf_path)
    img_count = 0
    for i in range(len(doc)):
        page = doc[i]
        image_list = page.get_images(full=True)
        for img_index, img in enumerate(image_list):
            xref = img[0]
            base_image = doc.extract_image(xref)
            image_bytes = base_image["image"]
            image_ext = base_image["ext"]
            # Exclude very small images which might be artifacts or borders
            if len(image_bytes) < 5000:
                continue
            image_filename = f"{pdf_name}_p{i+1}_i{img_index}.{image_ext}"
            image_filepath = os.path.join(out_dir, image_filename)
            with open(image_filepath, "wb") as f:
                f.write(image_bytes)
            img_count += 1
            print(f"Saved {image_filename}")
    print(f"Extracted {img_count} images from {pdf_name}.")
