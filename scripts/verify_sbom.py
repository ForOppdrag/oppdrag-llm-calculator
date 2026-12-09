"""Verify expected npm SBOM scope and basic CycloneDX structure (not full schema validation)."""
import json
import sys
from pathlib import Path

def read(path):
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    if data.get("bomFormat") != "CycloneDX" or not data.get("specVersion"):
        raise ValueError("Not a CycloneDX document: " + path)
    if data.get("metadata", {}).get("component", {}).get("name") != "oppdrag-llm-calculator":
        raise ValueError("Unexpected root component")
    return data.get("components", [])

runtime, development = map(read, sys.argv[1:])
if runtime:
    raise ValueError("Unexpected runtime npm dependencies")
names = {component.get("name") for component in development}
if not {"eslint", "fast-check", "test"}.issubset(names | {n.rsplit("/", 1)[-1] for n in names if isinstance(n, str)}):
    raise ValueError("Expected development dependencies missing")
print(f"CycloneDX scope verified: {len(runtime)} runtime and {len(development)} development components")
