// All story text, exercises and checks live here.
// Inline `code` in strings is rendered as <code>. Python blocks use String.raw so
// backslashes stay exactly as written.

export const META = {
  title: "Ritu Regimen Planner",
  subtitle: "The Mattur register",
  epigraph:
    "One should always follow the regimen suitable to the seasons for maintaining health and preventing disease.",
  epigraphSource: "Charaka Samhita, Sutrasthana 6.3, as cited in the talk this story draws on",
  disclaimer:
    "This is a fictional story. The seasonal guidance is a simplified summary of one talk on ritucharya and is here only to give the Python something to work on. It is not medical advice.",
};

const SEED_LOG = `date,ritu,followed,total
2026-07-01,Varsha,3,4
2026-07-02,Varsha,4,4
2026-07-03,Varsha,2,4
2026-09-20,Sharad,4,5
2026-09-21,Sharad,3,5
2026-09-22,Sharad,5,5
`;

export const PROLOGUE = {
  id: "prologue",
  title: "Mattur",
  kind: "story",
  paragraphs: [
  "Mattur, Karnataka. It is the third day of a dig in a dry field behind the village. Your trowel scrapes against something that is not stone.",
  "It is a sealed clay jar. Inside, wrapped in cloth, there is a bundle of palm leaves tied with a cord. You lift the bundle towards the light.",
  "The light changes. The afternoon spins backwards: shadows swing the wrong way, the trench fills itself with soil, and the road, the wires and your laptop bag vanish one by one.",
  "When it stops, you are in the same field, centuries earlier. There is a roof overhead, and a woman at a wooden desk is looking at you as if you were expected. The palm leaves in your hands, brittle a moment ago, are fresh and new.",
  "\"You are late,\" says Vaidya Revati. \"The season is turning, and nobody here does anything without first asking which ritu it is.\"",
  "She pushes the bundle across the desk. \"I used to keep the ritus in my head. It was all here, in my memory. And now, now it's all gone. Wiped out,\" she whispers, forlorn. \"They say you're here to help. That you can log all that information. So...\""
],
  action: "Take the chair",
};

export const EPILOGUE = {
  id: "epilogue",
  title: "Back in the trench",
  kind: "story",
  paragraphs: [
    "Revati closes the last page. \"Now anyone who can open this can read it,\" she says, \"and a record that can be read can be kept.\"",
    "The cord around the leaves loosens. When you look up, the roof is gone. You are kneeling in the trench at Mattur with the trowel in your hand, and the jar beside you is empty.",
    "On your laptop, `report.json` is still open.",
  ],
  recap: [
    ["Read a JSON file into dicts and lists", "`open(..., encoding=\"utf-8\")`, `json.load(f)`"],
    ["Read JSON from a string, survive damage", "`json.loads(text)`, `except json.JSONDecodeError`"],
    ["Handle a key that may be missing", "`d.get(key, default)` instead of `d[key]`"],
    ["Write rows from dicts to CSV", "`csv.DictWriter`, `writeheader()`, `writerows()`, `newline=\"\"`"],
    ["Read CSV rows (all values are text)", "`csv.DictReader`, `int()`"],
    ["Write JSON that people can read", "`json.dump(obj, f, indent=2, ensure_ascii=False)`"],
    ["Convert what JSON cannot store", "`date.isoformat()`, `sorted(a_set)`"],
  ],
  closing: [
    "When to use which: JSON suits nested records like the register, where a ritu holds lists and dicts. CSV suits flat rows like the daily log, and opens in any spreadsheet.",
  ],
  sources: [
    "Seasonal content: a summary of a talk on ritucharya by Dr Padmavathi Pramod K S (https://www.youtube.com/watch?v=O8BF1NVsRtE), which cites the Charaka Samhita. The month ranges are a common two-months-per-season approximation and are not taken from the talk.",
  ],
};

const R = String.raw;

export const CHAPTERS = [
  {
    id: "memory", title: "The scribe's memory",
    story: "Revati kept the whole year in her head, and one morning it was gone. How do you write a tree on a flat page?",
    predict: ["A Python dictionary is only in memory. The program ends. What happens to it?", ["Python saves it", "It is gone", "It becomes a file"]], answer: 1,
    concept: "Data in memory disappears; data in a file stays. Serialization turns data into text that can be saved. Deserialization turns that text back into data.",
    mistake: "JSON text looks like a dictionary but is still a string until you load it.",
    explore: { type: "flatten", parts: ["{", '"name": "Vasanta", ', '"months": ', "[3, ", "4]", "}"] },
    task: "Fill in the two blanks: `json.dumps` makes text, `json.loads` rebuilds it.",
    hint: "text = json.dumps(ritu), then use json.loads on text.",
    starter: R`import json
ritu = {"name": "Vasanta"}

text = ""     # turn ritu into JSON text
back = None   # turn text back into a dict
print(text)
`,
    solution: R`import json
ritu = {"name": "Vasanta"}

text = json.dumps(ritu)
back = json.loads(text)
print(text)
`,
    check: R`check("text holds JSON", lambda: '"Vasanta"' in text, "Use json.dumps.")
check("back equals ritu", lambda: back == ritu, "Use json.loads.")`,
    recap: "dumps writes, loads rebuilds.",
  },
  {
    id: "formats", title: "Two ways to write a year",
    story: "The village needs the full regimen and a daily ticksheet. One has lists inside lists, the other is simple rows.",
    predict: ["Which format fits a ritu that holds lists inside it?", ["CSV", "Either, equally well", "JSON"]], answer: 2,
    concept: "Nested data (a tree) suits JSON. Tabular data (rows and columns) suits CSV.",
    mistake: "Squeezing a list into one CSV cell, so nobody knows if it is one value or several.",
    explore: { type: "sort", items: [["A ritu with its months and practices", "scroll"], ["Day-by-day ticks", "ledger"], ["A list of months inside one ritu", "scroll"], ["Date and done columns", "ledger"], ["Optional yoga entry", "scroll"], ["One row per morning", "ledger"], ["Nested settings for each season", "scroll"], ["A table of names and counts", "ledger"]] },
    task: "A ticksheet is rows, so use CSV. Add one row for Vasanta, day 1, done yes.",
    hint: 'writer.writerow({"ritu": "Vasanta", "day": 1, "done": "yes"})',
    starter: R`import csv
with open("ticks.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["ritu", "day", "done"])
    writer.writeheader()
    # add your row here
`,
    solution: R`import csv
with open("ticks.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["ritu", "day", "done"])
    writer.writeheader()
    writer.writerow({"ritu": "Vasanta", "day": 1, "done": "yes"})
`,
    check: R`import csv
check("the ticksheet has the Vasanta row", lambda: list(csv.DictReader(open("ticks.csv"))) == [{"ritu": "Vasanta", "day": "1", "done": "yes"}], "Use writer.writerow.")`,
    recap: "The shape of the data picks the format.",
  },
  {
    id: "survival", title: "What survives the journey",
    story: "A date, a pair of months and a set of foods go into the scroll, and they do not all come back the same.",
    predict: ["The tuple (3, 4) goes through JSON. What comes back?", ["A tuple", "A list", "A string"]], answer: 1,
    concept: "JSON has few types. Tuples come back as lists and integer keys as strings. Dates and sets cannot be saved directly. None survives as null.",
    mistake: "Assuming that a successful save means an identical load.",
    explore: { type: "run", cells: [R`import json
print(json.loads(json.dumps({1: "one"})))`, R`import json
print(json.loads(json.dumps(None)))`, R`import json, datetime
json.dumps(datetime.date(2026, 3, 15))`, R`import json
json.dumps({"barley", "honey"})`] },
    task: "The months went in as a tuple and came back as a list. Turn them back into a tuple.",
    hint: "tuple(back)",
    starter: R`import json
months = (3, 4)
back = json.loads(json.dumps(months))
restored = back   # change this line
print(restored)
`,
    solution: R`import json
months = (3, 4)
back = json.loads(json.dumps(months))
restored = tuple(back)
print(restored)
`,
    check: R`check("restored is a tuple again", lambda: restored == (3, 4), "Use tuple().")`,
    recap: "Check what changed, and convert it back.",
  },
  {
    id: "text", title: "Everything is text",
    story: "Revati's ticksheet counts water pots, and the day's total looks very wrong.",
    predict: ["Two CSV cells hold 9 and 12. You add them as read. What do you get?", ["21", "An error", '"912"']], answer: 2,
    concept: "CSV stores only text, so convert numbers before doing maths. A value that contains a comma must be quoted.",
    mistake: 'Splitting lines with split(",") breaks quoted values.',
    explore: { type: "run", cells: [R`import csv
row = next(csv.reader(["9,12"]))
print(row, row[0] + row[1])`, R`import csv
print(next(csv.reader(['rice, cooked,2'])))`, R`import csv
print(next(csv.reader(['"rice, cooked",2'])))`] },
    task: "Fix the total so that it adds numbers, not text.",
    hint: "Wrap each value in int().",
    files: { "ledger.csv": "item,morning,evening\nwater pots,9,12\n" },
    starter: R`import csv
with open("ledger.csv", newline="") as f:
    row = next(csv.DictReader(f))
total = row["morning"] + row["evening"]   # fix this line
print(total)
`,
    solution: R`import csv
with open("ledger.csv", newline="") as f:
    row = next(csv.DictReader(f))
total = int(row["morning"]) + int(row["evening"])
print(total)
`,
    check: R`check("total is the number 21", lambda: total == 21, "Use int() on both values.")`,
    recap: "Read text, convert, then calculate.",
  },
  {
    id: "torn", title: "The torn page",
    story: "A damp page is half readable, and some ritus have no yoga entry.",
    predict: ["json reads a page that is cut off halfway. What happens?", ["It returns the first half", "It raises an error", "It returns None"]], answer: 1,
    concept: "Reading can fail. Catch json.JSONDecodeError for damaged text, and use .get() with a default for a missing key.",
    mistake: "A bare except, which also hides your own typos.",
    explore: { type: "spot", files: [['{"name": "Sharad", "months": [9, 1', "The text stops early"], ["{'name': 'Sharad'}", "Single quotes"], ['{"name": "Sharad",}', "Trailing comma"]] },
    task: 'Set `page` to None when the page is damaged, and give `yoga` the default "none listed".',
    hint: 'page = None, and sharad.get("yoga", "none listed")',
    starter: R`import json
try:
    page = json.loads('{"name": "Sha')
except json.JSONDecodeError:
    page = "?"    # change this

sharad = {"name": "Sharad"}
yoga = ""         # use sharad.get
`,
    solution: R`import json
try:
    page = json.loads('{"name": "Sha')
except json.JSONDecodeError:
    page = None

sharad = {"name": "Sharad"}
yoga = sharad.get("yoga", "none listed")
`,
    check: R`check("the damaged page becomes None", lambda: page is None, "Change the except block.")
check("catches a specific error", lambda: "except json.JSONDecodeError" in __source__, "Name json.JSONDecodeError.")
check("missing yoga gets a default", lambda: yoga == "none listed", "Use .get().")`,
    recap: "Expect damage and gaps.",
  },
  {
    id: "report", title: "The closing report",
    story: "Revati wants one file that the next scribe can open and read.",
    predict: ["What should decide the format of a file?", ["Always use JSON", "The data's shape and its reader", "Whichever is shorter"]], answer: 1,
    concept: "Choosing a format is a decision with reasons: is the data nested or tabular, which types does it hold, and who will read it?",
    mistake: "Choosing by habit.",
    explore: { type: "choose", cases: ["A school timetable", "Sensor readings", "App settings"] },
    task: "Make the report readable for a person: indented, with the Sanskrit kept as written.",
    hint: "Add indent=2 and ensure_ascii=False.",
    starter: R`import json
report = {"name": "Sharad", "name_sa": "शरद"}
with open("report.json", "w", encoding="utf-8") as f:
    json.dump(report, f)   # add two settings
`,
    solution: R`import json
report = {"name": "Sharad", "name_sa": "शरद"}
with open("report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, indent=2, ensure_ascii=False)
`,
    check: R`def text(): return open("report.json", encoding="utf-8").read()
check("report is indented", lambda: "\n  " in text(), "indent=2")
check("Sanskrit is readable", lambda: "शरद" in text(), "ensure_ascii=False")`,
    recap: "Write for whoever reads it next.",
  },
].map((c, i) => ({
  ...c,
  number: i + 1,
  teaches: c.recap,
  story: [c.story],
  task: [c.task],
  hints: [c.hint],
  concept: { title: "Name it", paragraphs: [c.concept, "Common mistake: " + c.mistake] },
}));

EPILOGUE.recap = CHAPTERS.map((c) => [c.title, c.recap]);
