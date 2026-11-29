"""Exit nonzero when a changed inventory did not reach its requested review state."""

import os
import sys


def main():
    if os.environ["VALIDATORS"] != "pass":
        print("Regenerated proof failed validation. Inspect the validator logs.", file=sys.stderr)
        return 1
    if os.environ["OPEN_PR"] == "true" and not os.environ.get("PR_URL"):
        print("No refresh PR was opened. Review the signed branch in the run summary.", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
