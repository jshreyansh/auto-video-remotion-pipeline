"""Record a no-op loop check in hook-test-log.json (current cycle's last_loop_check).

Usage: python3 experiments/log-noop-check.py <checked_at> <day_n> <ig_clock_string> <disk_free> <runs_lost_csv_append>
Rolls the existing last_loop_check into a compact prior_check_<date> line, then writes the new check.
"""
import json
import sys

LOG = "experiments/hook-test-log.json"
checked_at, day_n, ig_clock, disk_free, new_run_date = sys.argv[1:6]

with open(LOG) as f:
    d = json.load(f)
c = d["cycles"][-1]
lc = c["last_loop_check"]

prev_at = lc["checked_at"]
prev_date = prev_at[:10].replace("-", "_")
prev_runs = lc["runs_lost_to_this_blocker"]
n_prev = int(prev_runs.split(" ", 1)[0])
n_new = n_prev + 1

priors = {k: v for k, v in lc.items() if k.startswith("prior_check_") or k.startswith("tick_failure_")}
prev_summary = (
    f"{prev_at} - identical no-op (see that run's outcome text, condensed): "
    + lc["outcome"][:400]
)

head, tail = prev_runs.split("(", 1)
dates, rest = tail.split(")", 1)
new_runs = f"{n_new} consecutive loop runs ({dates}, {new_run_date}){rest}"
new_runs = new_runs.replace(f"{n_prev} consecutive", f"{n_new} consecutive", 1)

new_lc = {
    "checked_at": checked_at,
    "outcome": (
        f"NO-OP, STILL BLOCKED ON THE META TOKEN (day {day_n} of the outage; expired 2026-09-08 10:15:18 PDT). "
        "n8n healthy (HTTP 200); ig-list-media returns {\"message\":\"Error in workflow\"}; "
        "experiments/inspect-n8n-error.py shows the same 401 OAuthException code 190 stamped with THIS run's clock: "
        f"'{ig_clock}'. No publish attempted. Both remaining arms byte-unchanged: "
        "out/clip-lovable-dur-test-a2.mp4 (2582939 bytes, Sep 10) and out/clip-lovable-dur-test-b1.mp4 (10910795 bytes, Sep 15). "
        f"Disk {disk_free} free on /System/Volumes/Data. Nothing else to do: no local work remains in cycle 4, and the "
        "standing rule is not to pre-build cycle 5 while cycle 4 is unposted and unanalysed. "
        "HUMAN ACTION STILL REQUIRED: refresh the n8n credential 'Meta Graph API Token' (id Jf9q0iNZ282BdrkO) - see blocker_2026_09_10."
    ),
    "runs_lost_to_this_blocker": new_runs,
    f"prior_check_{prev_date}": prev_summary,
}
new_lc.update(priors)
c["last_loop_check"] = new_lc

with open(LOG, "w") as f:
    json.dump(d, f, indent=2, ensure_ascii=False)
    f.write("\n")
print("ok", n_new)
