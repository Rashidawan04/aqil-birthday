AQIL MINHAS — BIRTHDAY WEBSITE
================================

PAGES
- index.html     Birthday welcome page and countdown
- memories.html  Responsive photo gallery with click-to-enlarge
- letter.html    Heartfelt birthday letter from his older brother

HOW TO PREVIEW
1. Extract this ZIP file.
2. Open index.html in Chrome or Microsoft Edge.
3. Use the navigation links to visit all three pages.

HOW TO ADD AQIL'S REAL PHOTOS
The current images are attractive replaceable placeholders in the photos folder.
For each photo, either:
A) Replace the placeholder SVG with your own photo but keep the exact filename and extension, OR
B) If your photo is JPG/PNG, edit the corresponding image src in the HTML and data-photo
   attribute in memories.html to match the new filename.

Photo locations:
- photos/Aqilh.jpg  -> Aqil's main portrait (homepage)
- photos/Aqil5.jpg  -> Gallery image 1
- photos/Aqil2.jpg  -> Gallery image 2
- photos/Aqil3.jpg  -> Gallery image 3
- photos/Aqil4.jpg  -> Gallery image 4
- photos/Aqil5.jpg  -> Gallery image 5

For easiest replacement, name your photos:
aqil-hero.jpg, memory-1.jpg, memory-2.jpg, memory-3.jpg, memory-4.jpg, memory-5.jpg
Then update the matching .svg references in index.html and memories.html to .jpg.
Keep all files in the photos folder.

CUSTOMIZATION
- Change the birthday message in letter.html.
- Change gallery captions in memories.html (data-caption and visible caption).
- The countdown automatically targets the next December 27 based on the visitor's device date.
- Google Fonts are loaded online; the site still works without them using fallback fonts.

PUBLISHING
You can upload the extracted folder to GitHub Pages, Netlify, or another static website host.
No paid backend, database, or server is required.
