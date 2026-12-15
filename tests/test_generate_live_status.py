#!/usr/bin/env python3
# SPDX-License-Identifier: Apache-2.0
"""Offline tests for scripts/generate_live_status.py (no network)."""
import json
import sys
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import generate_live_status as g  # noqa: E402

NOW = datetime(2026, 12, 15, 3, 0, tzinfo=timezone.utc)


def resp(status=200, body=b"", headers=None, error=None):
    return {"status": status, "body": body, "headers": headers or {}, "error": error, "attempts": 3}


def j(o):
    return json.dumps(o).encode()


class Classify(unittest.TestCase):
    def test_page_states(self):
        self.assertEqual(g.classify("page", resp(200), NOW)[0], "REACHABLE_200")
        self.assertEqual(g.classify("page", resp(404), NOW)[0], "HTTP_404")
        self.assertEqual(g.classify("page", resp(None, error="TimeoutError"), NOW)[0], "UNAVAILABLE")

    def test_challenge_is_not_down(self):
        r = resp(403, b"<title>Just a moment...</title>", {"cf-mitigated": "challenge"})
        state, reason = g.classify("page", r, NOW)
        self.assertEqual(state, "BOT_CHALLENGED")
        self.assertIn("could not see", reason)

    def test_readiness(self):
        ok = {"status": "ok", "operational_readiness": {"ready": True, "status": "READY"}}
        bad = {"status": "ok", "operational_readiness": {"ready": False, "status": "NOT_READY",
               "frontier": {"blocked_tiles": [{"name": "Energy operator"}]}}}
        self.assertEqual(g.classify("readiness", resp(200, j(ok)), NOW)[0], "READY")
        state, reason = g.classify("readiness", resp(200, j(bad)), NOW)
        self.assertEqual(state, "NOT_READY")
        self.assertIn("Energy operator", reason)
        self.assertEqual(g.classify("readiness", resp(200, b"<html>"), NOW)[0], "UNEXPECTED_BODY")

    def test_liveness_never_claims_readiness(self):
        state, reason = g.classify("liveness", resp(200, j({"status": "ok"})), NOW)
        self.assertEqual(state, "REACHABLE_200")
        self.assertIn("not a readiness claim", reason)

    def test_ledger_fresh_stale(self):
        fresh = {"receipts": [{"ts_utc": (NOW - timedelta(hours=3)).isoformat()}]}
        stale = {"receipts": [{"ts_utc": "2026-12-05T08:38:17+00:00"}]}
        self.assertEqual(g.classify("ledger", resp(200, j(fresh)), NOW)[0], "FRESH")
        self.assertEqual(g.classify("ledger", resp(200, j(stale)), NOW)[0], "STALE")
        self.assertEqual(g.classify("ledger", resp(200, j({"receipts": []})), NOW)[0], "UNEXPECTED_BODY")


class FutureReceipts(unittest.TestCase):
    def test_future_dated_receipt_is_clock_skew(self):
        far = {"receipts": [{"ts_utc": (NOW + timedelta(minutes=11)).isoformat()},
                            {"ts_utc": (NOW - timedelta(hours=1)).isoformat()}]}
        state, reason = g.classify("ledger", resp(200, j(far)), NOW)
        self.assertEqual(state, "CLOCK_SKEW")
        self.assertIn("clock skew or bad timestamp", reason)

    def test_small_future_skew_is_tolerated(self):
        near = {"receipts": [{"ts_utc": (NOW + timedelta(minutes=9)).isoformat()}]}
        self.assertEqual(g.classify("ledger", resp(200, j(near)), NOW)[0], "FRESH")

    def test_clock_skew_is_not_good(self):
        doc = g.probe(NOW, lambda url: resp(200, j({"status": "ok", "operational_readiness": {"ready": True},
                                                       "receipts": [{"ts_utc": "2027-06-01T00:00:00+00:00"}]})))
        self.assertIn("khipu-ledger", doc["summary"]["attention"])


class Render(unittest.TestCase):
    def doc(self):
        return g.probe(NOW, lambda url: resp(200, j({"status": "ok", "receipts": [{"ts_utc": NOW.isoformat()}],
                                                     "operational_readiness": {"ready": True}})))

    def test_probe_shape_and_claims(self):
        d = self.doc()
        self.assertEqual(d["schema"], g.SCHEMA)
        self.assertIs(d["production_authorization"], False)
        self.assertEqual(d["evidence_class"], "OBSERVED_SNAPSHOT")
        self.assertEqual(d["summary"]["total"], len(g.CHECKS))

    def test_splice_is_idempotent_and_escaped(self):
        d = self.doc()
        d["checks"][0]["reason"] = '<script>alert(1)<\/script> & "q"'
        panel = g.render_panel(d)
        self.assertNotIn("<script>", panel)
        page = "<main>\n" + g.BEGIN + "\nOLD\n" + g.END + "\n</main>"
        once = g.splice(page, panel)
        self.assertEqual(g.splice(once, panel), once)
        self.assertIn("&lt;script&gt;", once)

    def test_missing_markers_fail_closed(self):
        with self.assertRaises(SystemExit):
            g.splice("<main></main>", "x")

    def test_committed_page_matches_committed_json(self):
        doc = json.loads((ROOT / "status" / "live.json").read_text())
        self.assertEqual(doc["schema"], g.SCHEMA)
        self.assertIs(doc["production_authorization"], False)
        expected = g.splice((ROOT / "status" / "index.html").read_text(), g.render_panel(doc))
        self.assertEqual(expected, (ROOT / "status" / "index.html").read_text())

    def test_no_forbidden_domain_or_mention(self):
        text = (ROOT / "scripts" / "generate_live_status.py").read_text() + (ROOT / "status" / "live.json").read_text()
        self.assertNotIn("a11oy.com", text.replace("a-11-oy.com", ""))


if __name__ == "__main__":
    unittest.main(verbosity=1)
