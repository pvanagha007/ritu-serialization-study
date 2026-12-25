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
    "She pushes the bundle across the desk. \"I used to keep the ritus in my head. It was all here, in my memory. And now, now it's all gone. Wiped out,\" she whispers, forlorn. \"They say you're here to help. That you can log all that information. So...\"",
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

const R=String.raw;
const RAW=[
{title:"The scribe's memory",story:"Revati keeps the whole year in her head, and it is gone when she sleeps. How do you write a tree on a flat page?",
predict:["If a Python dictionary is only in memory and the program ends, what happens?",["It is gone","Python saves it","It becomes a file"]],
explore:{type:"flatten",parts:['{','"name": "Vasanta", ','"months": ','[3, ','4]','}']},
concept:"Data in memory disappears; data in a file stays. Serialization writes data out as text. Deserialization reads it back.",mistake:"The text that looks like a dictionary is still a str. You cannot look up keys until you load it.",
task:"Turn ritu into JSON text called text, rebuild it as back, then print text and its type.",hint:"dumps gives a string; loads takes a string.",
starter:R`import json
ritu = {"name": "Vasanta", "months": [3, 4]}
text = ""
back = None
`,solution:R`import json
ritu = {"name": "Vasanta", "months": [3, 4]}
text = json.dumps(ritu)
back = json.loads(text)
print(text, type(text))
`,check:R`assert isinstance(text, str) and text, "text should be a JSON string"
import json
assert json.loads(text) == ritu and back == ritu, "back should equal ritu"`,recap:"dumps writes, loads rebuilds."},

{title:"Two ways to write a year",story:"The village needs the full regimen and a daily ticksheet. A farmer only asks what to watch for this month; the regimen answers, the ticksheet cannot.",
predict:["Which fits a ritu that holds lists inside it?",["JSON","CSV","Either, equally well"]],
explore:{type:"sort",items:[["A ritu with its months and practices","scroll"],["Day-by-day ticks","ledger"],["A list of months inside one ritu","scroll"],["Date and done columns","ledger"],["Optional yoga entry","scroll"],["One row per morning","ledger"],["Nested settings for each season","scroll"],["A table of names and counts","ledger"]]},
concept:"Nested data (a tree) suits JSON. Tabular data (rows and columns) suits CSV.",mistake:"Squeezing a list into one CSV cell: the reader cannot tell if it is one value or several.",
task:"Load ritus.json, then write ticks.csv with the columns ritu, day, done and two rows.",hint:"csv.DictWriter needs fieldnames; call writeheader first.",
starter:R`import csv, json
with open("ritus.json", encoding="utf-8") as f:
    data = json.load(f)
# write ticks.csv here
`,solution:R`import csv, json
with open("ritus.json", encoding="utf-8") as f:
    data = json.load(f)
with open("ticks.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["ritu", "day", "done"])
    w.writeheader()
    for day in (1, 2):
        w.writerow({"ritu": data["ritus"][0]["name"], "day": day, "done": "yes"})
`,check:R`import os, csv
assert os.path.exists("ticks.csv"), "ticks.csv was not written"
rows = list(csv.DictReader(open("ticks.csv", newline="")))
assert len(rows) == 2 and list(rows[0]) == ["ritu", "day", "done"], "need the header and two rows"`,recap:"The shape of the data picks the format."},

{title:"What survives the journey",story:"A date, a pair of months and a set of foods go into the scroll and come back changed.",
predict:["A tuple (3, 4) goes through JSON. What comes back?",["A list","A tuple","A string"]],
explore:{type:"run",cells:[R`import json
print(json.loads(json.dumps((3, 4))))`,R`import json
print(json.loads(json.dumps({1: "one"})))`,R`import json
print(json.loads(json.dumps(None)))`,R`import json, datetime
json.dumps(datetime.date(2026, 3, 15))`,R`import json
json.dumps({"barley", "honey"})`]},
concept:"JSON has only objects, arrays, strings, numbers, true, false and null. Tuples return as lists and integer keys as strings. Dates and sets raise TypeError. None survives, written as null.",mistake:"Assuming a successful save means an identical load.",
task:"Fix entry so it saves to visit.json, then rebuild the date as restored.",hint:"day.isoformat(), sorted(foods), date.fromisoformat(...).",
starter:R`import json
from datetime import date
entry = {"day": date(2026, 3, 15), "foods": {"barley", "honey"}}
with open("visit.json", "w") as f:
    pass  # json.dump(entry, f)  <- uncomment to see the TypeError
restored = None
`,solution:R`import json
from datetime import date
entry = {"day": date(2026, 3, 15).isoformat(), "foods": sorted({"barley", "honey"})}
with open("visit.json", "w") as f:
    json.dump(entry, f)
with open("visit.json") as f:
    restored = date.fromisoformat(json.load(f)["day"])
`,check:R`from datetime import date
assert restored == date(2026, 3, 15), "restored should be a date again"`,recap:"Convert on the way out, convert back on the way in."},

{title:"Everything is text",story:"In the ticksheet, 9 + 12 gives “912”.",
predict:["CSV cells hold 9 and 12. You add them as read. Result?",['"912"',"21","An error"]],
explore:{type:"run",cells:[R`import csv
row = next(csv.reader(["9,12"]))
print(row, row[0] + row[1])`,R`import csv
print(next(csv.reader(['rice, cooked,2'])))`,R`import csv
print(next(csv.reader(['"rice, cooked",2'])))`]},
concept:"CSV stores only text, so convert every number. A value containing a comma must be quoted; the csv module does this when it writes.",mistake:"Splitting lines with split(\",\") breaks quoted values.",
task:"Read ledger.csv and put the sum of morning and evening in total.",hint:"Use DictReader and int().",seeds:{"ledger.csv":"item,morning,evening\nwater pots,9,12\n"},
starter:R`import csv
with open("ledger.csv", newline="") as f:
    row = next(csv.DictReader(f))
total = row["morning"] + row["evening"]
print(total)
`,solution:R`import csv
with open("ledger.csv", newline="") as f:
    row = next(csv.DictReader(f))
total = int(row["morning"]) + int(row["evening"])
print(total)
`,check:R`assert total == 21, "total should be the number 21"`,recap:"Read text, convert, then calculate."},

{title:"The torn page",story:"A damp page is half readable, and two ritus have no yoga entry.",
predict:["json.load meets a file cut off halfway. What happens?",["It raises an error","It returns the first half","It returns None"]],
explore:{type:"spot",files:[['{"name": "Sharad", "months": [9, 1',"The text stops early"],["{'name': 'Sharad'}","Single quotes"],['{"name": "Sharad",}',"Trailing comma"]]},
concept:"Reading can fail. Catch json.JSONDecodeError, check what you got, and use .get() for values that may be missing. Stop, skip or default is your decision.",mistake:"A bare except that hides every error, including your own typos.",
task:"Set page to None if page.json is damaged. Then set yoga to Sharad's yoga, or \"none listed\".",hint:"try/except json.JSONDecodeError; ritu.get(\"yoga\", \"none listed\").",seeds:{"page.json":'{"name": "Sharad", "mon'},
starter:R`import json
page = "unread"  # json.load page.json safely
with open("ritus.json", encoding="utf-8") as f:
    sharad = json.load(f)["ritus"][4]
yoga = ""  # sharad["yoga"] raises KeyError here
`,solution:R`import json
try:
    with open("page.json") as f:
        page = json.load(f)
except json.JSONDecodeError:
    page = None
with open("ritus.json", encoding="utf-8") as f:
    sharad = json.load(f)["ritus"][4]
yoga = sharad.get("yoga", "none listed")
`,check:R`assert page is None, "the damaged page should become None"
assert yoga == "none listed", "use a default for the missing yoga"`,recap:"Expect damage and gaps."},

{title:"The closing report",story:"Revati wants one file for the next scribe.",
predict:["What should decide the format?",["The data's shape and its reader","Always JSON","Whichever is shorter"]],
explore:{type:"choose",cases:["A school timetable","Sensor readings","App settings"]},
concept:"Choosing a format is a decision with reasons. Ask: nested or tabular, which types, and who reads it?",mistake:"Choosing by habit.",
task:"Write data to report.json, readable and with Devanagari kept, then read it into again.",hint:"indent=2, ensure_ascii=False, encoding=\"utf-8\".",
starter:R`import json
with open("ritus.json", encoding="utf-8") as f:
    data = json.load(f)
again = None
`,solution:R`import json
with open("ritus.json", encoding="utf-8") as f:
    data = json.load(f)
with open("report.json", "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, ensure_ascii=False)
with open("report.json", encoding="utf-8") as f:
    again = json.load(f)
`,check:R`text = open("report.json", encoding="utf-8").read()
assert "\n  " in text and data["ritus"][4]["name_sa"] in text, "use indent=2 and ensure_ascii=False"
assert again == data, "again should equal data"`,recap:"Save, read back, compare."}];

const IDS=["memory","formats","survival","text","torn","report"];
const CHECKS=[
R`import json
check("text is JSON text", lambda: isinstance(text, str) and json.loads(text) == ritu, "Use json.dumps.")
check("back equals ritu", lambda: back == ritu, "Use json.loads.")`,
R`import csv
def rows(): return list(csv.DictReader(open("ticks.csv", newline="")))
check("header is ritu, day, done", lambda: list(rows()[0]) == ["ritu", "day", "done"], "Use DictWriter and writeheader.")
check("two rows are written", lambda: len(rows()) == 2)`,
R`import json
from datetime import date
check("visit.json loads", lambda: json.load(open("visit.json")), "Convert the date and the set first.")
check("restored is a date again", lambda: restored == date(2026, 3, 15), "Use date.fromisoformat.")`,
R`check("total is the number 21", lambda: total == 21, "Use int() on both values.")`,
R`check("the damaged page becomes None", lambda: page is None, "Catch the error.")
check("catches a specific error", lambda: "except json.JSONDecodeError" in __source__, "Name json.JSONDecodeError.")
check("missing yoga gets a default", lambda: yoga == "none listed", "Use .get().")`,
R`def text(): return open("report.json", encoding="utf-8").read()
check("report is indented", lambda: "\n  " in text(), "indent=2")
check("Sanskrit names are readable", lambda: data["ritus"][4]["name_sa"] in text(), "ensure_ascii=False")
check("again equals data", lambda: again == data, "Read the file back.")`];
export const CHAPTERS=RAW.map((c,i)=>({id:IDS[i],number:i+1,title:c.title,teaches:c.recap,story:[c.story],
 predict:c.predict,explore:c.explore,recap:c.recap,
 concept:{title:"Name it",paragraphs:[c.concept,"Common mistake: "+c.mistake],code:c.starter.split("\n").slice(0,1)[0]},
 task:[c.task],hints:[c.hint],starter:c.starter,solution:c.solution,files:c.seeds,check:CHECKS[i]}));
EPILOGUE.recap=CHAPTERS.map(c=>[c.title,c.recap]);
