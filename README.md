# Ritu Club: serialization with JSON and CSV

Author: Anagha P V

> **Folder name:** `serialization-json-csv-rituclub`

A browser lesson that teaches Python's **`json` and `csv` modules** through a current problem. Asha runs a college health club whose 200 members log seasonal routines, inspired by ritucharya, in an app. She has one weekend to turn their files into a report. Each chapter solves one part of that problem, and the learner builds real Python by dragging or tapping code pieces into place.

## Concepts covered

One idea, serialization: files as the hand-off between programs, nested vs tabular data, what survives a round trip, CSV as text, damaged files, and choosing a format.

## How the learning flows

Each chapter runs problem, concept, try it, build it, result. "Try it" has a flip-card concept question and a no-typing activity.

| Chapter | The problem | What the learner does |
|---|---|---|
| Home | 200 files, one weekend | Reads the cards and picks a chapter |
| 1. The Sunday report | The app cannot hand data straight to the analysis | Orders the data's journey; builds `json.loads(text)` |
| 2. Two shapes of data | Nested exports and a flat sheet | Sorts data into JSON or CSV; loads both |
| 3. Does it come back the same? | Dates and IDs change | Predicts and runs round trips; adds `isoformat` |
| 4. Everything is text | 9 and 12 become 912 | Runs CSV cells; orders lines that convert with `int` |
| 5. The broken upload | 7 files are damaged | Spots the breaks; orders `try`/`except` |
| 6. The report | One report, in one click | Picks formats for three new cases with reasons; assembles the script |

## How the Python runs

Code runs as real Python in the browser through Pyodide (v0.27.7, from jsDelivr), in a web worker, so an endless loop is stopped after 10 seconds and the page stays responsive.

Checks are short Python programs (`js/lessons.js`, field `check`) that run after the assembled code and inspect the real results: variables and the files that were written. One also looks at the code itself.

Each run starts from the same files, so results do not depend on earlier runs.

## Entry point

`index.html`

## Dependencies

- A modern browser (Chrome, Edge, Firefox or Safari).
- Internet access the first time Python runs, to download Pyodide from jsDelivr.
- No npm packages, no build step, no backend, no LLM calls, no image files, no scores, stars or badges.

## How to run

Browsers block ES modules and web workers on `file://` pages, so serve the folder:

```bash
cd serialization-json-csv-rituclub
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Any static file server works.

Or use the Vercel app: <https://ritu-serialization-study.vercel.app/>

## Project files

- `index.html`: page shell
- `css/style.css`: styles (navy-to-pink palette, one accent per chapter, system fonts, no animation)
- `js/app.js`: home cards, chapters, pictures, activities, code builder, routing
- `js/lessons.js`: all lesson text, activities, code pieces, answers and checks
- `js/runner.js`: starts the Pyodide worker and enforces the time limit
- `js/python.worker.js`: loads Pyodide and runs one exercise at a time
- `js/harness.py`: runs the assembled code, then the checks, and reports errors in a beginner-friendly form
- `data/ritus.json`: reference register of the six ritus (not read by the current chapters)
- `tools/verify_lessons.py`: runs every answer through the same harness in plain CPython (needs Python 3.10+ and Node)

## Checking the lessons

```bash
python3 tools/verify_lessons.py
```

It confirms that each chapter's answer passes its checks and that one wrong code piece per chapter is caught.

## Content notes

- Ritu Club, Asha, the members and all sample data are invented.
- The seasonal content is a simplified summary of a talk on ritucharya by Dr Padmavathi Pramod K S (<https://www.youtube.com/watch?v=O8BF1NVsRtE>), which cites the Charaka Samhita.
- The month ranges in `data/ritus.json` are **not** from the talk. They use the common two-months-per-season approximation, and traditions and regions differ.
- The lesson is educational only, not medical advice.
