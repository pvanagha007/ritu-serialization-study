const R = String.raw;
export const CHAPTERS = [
{ title: "The Sunday report", color: "#1D356D", pics: ["phone", "file", "laptop"],
  problem: "Asha has 200 members' files and one weekend. Why can't the app just hand its data to her analysis?",
  concept: "Programs cannot share memory, so a file is the hand-off. Serialization writes data out as text; deserialization reads it back.",
  quiz: ["The app closes. What happens to data that was only in memory?", ["It is gone", "Python saves it", "Asha can still read it"], 0],
  activity: { type: "order", items: ["The app holds a member's data in memory", "The app writes it to a JSON file", "Asha receives the file", "Python reads it back into memory"] },
  build: { lines: ["import json", "text = '{\"member\": \"M01\", \"days\": 5}'", "data = ___(___)", "print(data)"], answer: ["json.loads", "text"], extra: ["json.dumps", "data"] },
  check: R`check("data is a dictionary again", lambda: data == {"member": "M01", "days": 5}, "Loading turns text into data.")` },

{ title: "Two shapes of data", color: "#37366E", pics: ["tree", "table"],
  problem: "The app exports nested data. The volunteer's sheet is flat rows.",
  concept: "Nested data (a tree) suits JSON. Tabular data (rows and columns) suits CSV.",
  quiz: ["Which fits seasons that each hold their own lists?", ["CSV", "JSON", "Neither"], 1],
  activity: { type: "sort", items: [["A member's seasons and habits", "JSON"], ["A daily tick log", "CSV"], ["A list of foods inside one season", "JSON"], ["Date and done columns", "CSV"], ["An optional yoga entry", "JSON"], ["One row per morning", "CSV"], ["Settings grouped by season", "JSON"], ["Names beside counts", "CSV"]] },
  files: { "member.json": '{"member": "M01", "Sharad": {"followed": 5}}', "log.csv": "member,day,done\nM01,1,yes\n" },
  build: { lines: ["import csv, json", 'with open("member.json") as f:', "    data = ___(f)", 'with open("log.csv", newline="") as g:', "    rows = list(___(g))", "print(data, rows)"], answer: ["json.load", "csv.DictReader"], extra: ["json.loads", "csv.reader"] },
  check: R`check("nested data is loaded", lambda: data["Sharad"]["followed"] == 5, "Read a JSON file with json.load.")
check("rows have column names", lambda: rows[0]["done"] == "yes", "DictReader uses the header.")` },

{ title: "Does it come back the same?", color: "#52366F", pics: ["file", "file"],
  problem: "Dates arrive as text, and numeric member IDs turn into text.",
  concept: "JSON has few types. Tuples return as lists, integer keys as text, and dates and sets must be converted before saving.",
  quiz: ["{1: 'Ravi'} goes through JSON. What is the key now?", ["The number 1", "The text '1'", "It is deleted"], 1],
  activity: { type: "run", cells: [R`import json
print(json.loads(json.dumps((3, 4))))`, R`import json
print(json.loads(json.dumps({1: "Ravi"})))`, R`import json, datetime
json.dumps(datetime.date(2026, 3, 15))`] },
  build: { lines: ["import json", "from datetime import date", "day = date(2026, 3, 15)", 'text = json.dumps({"day": day.___()})', "print(text)"], answer: ["isoformat"], extra: ["weekday", "today"] },
  check: R`check("the date is saved as text", lambda: "2026-03-15" in text, "Use the standard date text.")` },

{ title: "Everything is text", color: "#86396E", pics: ["table"],
  problem: "A member drank 9 and 12 cups. The report says 912.",
  concept: "CSV stores only text, so convert numbers. A value containing a comma must be quoted.",
  quiz: ["You add the CSV values 9 and 12 as read. What appears?", ["21", "An error", "912"], 2],
  activity: { type: "run", cells: [R`import csv
row = next(csv.reader(["9,12"]))
print(row[0] + row[1])`, R`import csv
print(next(csv.reader(['rice, cooked,2'])))`, R`import csv
print(next(csv.reader(['"rice, cooked",2'])))`] },
  files: { "cups.csv": "morning,evening\n9,12\n" },
  build: { lines: ["import csv", 'with open("cups.csv", newline="") as f:', "    ___", "___", "___", "___", "print(total)"], answer: ["row = next(csv.DictReader(f))", 'morning = int(row["morning"])', 'evening = int(row["evening"])', "total = morning + evening"], extra: ['total = row["morning"] + row["evening"]'] },
  check: R`check("total is 21", lambda: total == 21, "Convert before adding.")` },

{ title: "The broken upload", color: "#A43B71", pics: ["torn"],
  problem: "7 of the 200 files are damaged. One bad file must not stop the report.",
  concept: "Parsing can fail. Catch json.JSONDecodeError, then decide: stop, skip or use a default.",
  quiz: ["A file is cut off halfway. What does json do?", ["Raises an error", "Returns half", "Returns None"], 0],
  activity: { type: "spot", files: [['{"member": "M07", "days": [5, ', "The text stops early"], ["{'member': 'M08'}", "Single quotes"], ['{"member": "M09",}', "Trailing comma"]] },
  build: { lines: ["import json", "text = '{\"member\": \"M07\", '", "___", "    ___", "___", "    ___", "print(page)"], answer: ["try:", "page = json.loads(text)", "except json.JSONDecodeError:", "page = None"], extra: ["except:"] },
  check: R`check("the damaged file becomes None", lambda: page is None, "Set a default in except.")
check("only the JSON error is caught", lambda: "except json.JSONDecodeError" in __source__, "Name the error.")` },

{ title: "The report", color: "#C23E73", pics: ["report"],
  problem: "Asha wants the report in one click, now and next year.",
  concept: "Choose a format for a reason: the data's shape, its types and who reads it.",
  quiz: ["What should decide the format?", ["Always JSON", "Data shape and reader", "Shortest file"], 1],
  activity: { type: "choose", cases: ["A school timetable", "Sensor readings", "App settings"] },
  files: { "member.json": '{"member": "M01", "Sharad": {"followed": 5}}' },
  build: { lines: ["import json", "___", "    ___", "___", "___", "    ___"], answer: ['with open("member.json") as f:', "member = json.load(f)", 'report = {"member": member["member"], "followed": member["Sharad"]["followed"]}', 'with open("report.json", "w") as f:', "json.dump(report, f, indent=2)"], extra: ["json.dumps(report, f)"] },
  check: R`import json
check("report.json has the result", lambda: json.load(open("report.json")) == {"member": "M01", "followed": 5}, "Load, make the report, dump.")` }];
