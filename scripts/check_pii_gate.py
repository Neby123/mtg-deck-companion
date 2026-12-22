"""Forwarder to central Antigravity PII & Secret Merge Gate."""

from __future__ import annotations

import runpy
import sys
from pathlib import Path

CENTRAL = Path(r"C:\Users\Bonica\.gemini\scripts\check_pii_gate.py")
if not CENTRAL.exists():
    print(f"ERROR: Central PII gate not found at {CENTRAL}", file=sys.stderr)
    raise SystemExit(1)

runpy.run_path(str(CENTRAL), run_name="__main__")
