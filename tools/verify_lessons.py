"""Checks every chapter against real Python, using the same harness the browser uses.

Run from the study folder:   python3 tools/verify_lessons.py
Needs Python 3.10+ and Node (only to read js/lessons.js).
"""
import json
import os
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.environ["RITU_WORKDIR"] = tempfile.mkdtemp(prefix="ritu-")
sys.path.insert(0, os.path.join(ROOT, "js"))
import harness  # noqa: E402

dump = subprocess.run(
    ["node", "-e", "import('./js/lessons.js').then(m => console.log(JSON.stringify(m.CHAPTERS)))"],
    cwd=ROOT, capture_output=True, text=True, check=True,
).stdout
CHAPTERS = json.loads(dump)
RITUS = open(os.path.join(ROOT, "data", "ritus.json"), encoding="utf-8").read()

failures = []


def run(chapter, code):
    files = {"ritus.json": RITUS, **chapter.get("files", {})}
    return json.loads(harness.run_exercise(json.dumps({"code": code, "check": chapter["check"], "files": files})))


def expect(ok, message):
    print(("  ok    " if ok else "  FAIL  ") + message)
    if not ok:
        failures.append(message)


def variant(chapter, old, new):
    assert old in chapter["solution"], f"variant text not found in {chapter['id']}: {old!r}"
    return chapter["solution"].replace(old, new)


by_id = {c["id"]: c for c in CHAPTERS}
for ch in CHAPTERS:
    print(f"{ch['number']}. {ch['title']}")
    res = run(ch, ch["solution"])
    expect(res["error"] is None, "worked answer runs without an error" + (f": {res['error']}" if res["error"] else ""))
    expect(res["checks"] and all(c["ok"] for c in res["checks"]),
           "worked answer passes every check" + "".join(f"\n          not passing: {c['label']}" for c in res["checks"] if not c["ok"]))
    res = run(ch, ch["starter"])
    expect(res["error"] is None, "starter runs without an error" + (f": {res['error']}" if res["error"] else ""))
    expect(any(not c["ok"] for c in res["checks"]), "starter does not already pass every check")

print("Variants that should be caught")
for cid, old, new in [
    ("torn", "except json.JSONDecodeError:", "except:"),
    ("text", 'int(row["morning"]) + int(row["evening"])', 'row["morning"] + row["evening"]'),
    ("report", ", ensure_ascii=False", ""),
    ("report", "indent=2, ", ""),
]:
    assert old in by_id[cid]["solution"], old
    res = run(by_id[cid], by_id[cid]["solution"].replace(old, new))
    expect(any(not c["ok"] for c in res["checks"]), f"{cid}: {old} -> {new!r}")
print()
if failures:
    print(f"{len(failures)} problem(s)")
    sys.exit(1)
print("All lesson checks behave as intended.")
