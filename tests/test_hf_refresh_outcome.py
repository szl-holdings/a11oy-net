"""A successful refresh has passed validation and completed the requested PR handoff."""

import os
import subprocess
import sys
import unittest
from pathlib import Path


class RefreshStatusTest(unittest.TestCase):
    def test_status(self):
        script = Path(__file__).resolve().parents[1] / "scripts" / "check_hf_refresh_outcome.py"
        for valid, request, url, expected in (
            ("pass", "true", "https://github.com/owner/repo/pull/1", 0),
            ("pass", "true", "", 1),
            ("fail", "true", "https://github.com/owner/repo/pull/1", 1),
            ("pass", "false", "", 0),
            ("fail", "false", "", 1),
        ):
            with self.subTest(valid=valid, request=request, url=url):
                env = {**os.environ, "VALIDATORS": valid, "OPEN_PR": request, "PR_URL": url}
                run = subprocess.run([sys.executable, str(script)], env=env, capture_output=True)
                self.assertEqual(run.returncode, expected)


if __name__ == "__main__":
    unittest.main()
