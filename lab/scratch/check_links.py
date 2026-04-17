import os
import re

html_files = [f for f in os.listdir('.') if f.endswith('.html')]
pattern = re.compile(r'<a\s+[^>]*target="_blank"(?![^>]*rel="noopener noreferrer")[^>]*>', re.IGNORECASE)

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
        matches = pattern.findall(content)
        if matches:
            print(f"File: {file}")
            for match in matches:
                print(f"  Match: {match}")
