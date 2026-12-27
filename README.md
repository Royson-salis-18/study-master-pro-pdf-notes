# StudyMaster Pro — Interactive PDF & TXT Q&A Study App

An interactive browser-based study tool that parses **PDF** and **TXT** question-and-answer notes into expandable, searchable, syntax-highlighted study cards with progress tracking and keyboard shortcuts.


## Real-World Application & Why It Exists

Students revising from 100-page lecture PDFs and Q&A sheets struggle with passive reading and cannot quickly search or quiz themselves.

- **Problem solved**: Converts static PDF/TXT notes into interactive, searchable, syntax-highlighted Q&A flashcards with progress tracking.

---

## Preview

![StudyMaster Pro Preview](docs/screenshots/preview.png)

---

## Use Case & How It Works

1. **Upload / Drag & Drop (`src/components/fileUpload.js`, `src/utils/pdfUtils.js`)**: Extracts text from uploaded `.pdf` (via `pdfjs-dist`) or `.txt` files (including `test-sample.txt`).
2. **Q&A Parsing (`src/utils/parser.js`)**: Detects multiple question/answer patterns and formats code blocks with `Prism.js` syntax highlighting.
3. **Interactive Study Controls (`src/components/qaCards.js`, `src/components/studyControls.js`, `src/utils/keyboardShortcuts.js`)**: Search notes, expand/collapse all cards, track study progress, and navigate via keyboard shortcuts.

---

## Tech Stack

- **Frontend**: Vanilla JavaScript (ES modules), HTML5, CSS3 (`src/styles/`)
- **Libraries (`package.json`)**: `pdfjs-dist` `3.11.174`, `prismjs` `1.29.0`, `file-saver` `2.0.5`
- **Dev Servers**: `server.py` (Python, port `8000`) or `live-server` (`npm start`, port `3000`)

---

## Setup & Usage

```bash
git clone https://github.com/Royson-salis-18/study-master-pro-pdf-notes.git
cd study-master-pro-pdf-notes

# Option A: Python server (port 8000)
python3 server.py

# Option B: Node live-server (port 3000)
npm install && npm start
```

> Upload `test-sample.txt` to test Q&A parsing immediately. See [`QUICKSTART.md`](QUICKSTART.md) for troubleshooting.
