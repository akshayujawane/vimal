# switch-images-to-local.py
# Run this script once you download your images into assets/images/
# Usage: python switch-images-to-local.py

import glob
import re

pattern = re.compile(r'https?://vimal\.ind\.in/wp-content/uploads/\d{4}/\d{2}/')

files = glob.glob("*.html") + glob.glob("components/*.html") + glob.glob("assets/js/*.js")
updated_count = 0

for filepath in files:
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
    new_content, count = pattern.subn("assets/images/", content)
    if count > 0:
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(new_content)
        print(f"Updated {count} image/file paths in {filepath}")
        updated_count += count

print(f"Done! Replaced {updated_count} URLs with local assets/images/ paths.")
