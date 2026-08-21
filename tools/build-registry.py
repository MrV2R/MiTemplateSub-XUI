#!/usr/bin/env python3
"""
tools/build-registry.py

Repackages every folder in themes/ into packages/<id>.zip and rewrites
registry.json from what is actually on disk — including a sha256 checksum for
every package, so MiXui can verify each download before installing it.

Usage:
    python3 tools/build-registry.py            # rebuild packages + registry
    python3 tools/build-registry.py --check    # verify only, change nothing

Add a theme by dropping its folder in themes/ and running this script.
"""

import argparse
import hashlib
import json
import os
import sys
import zipfile

REGISTRY_VERSION = "2.1.1"
MANAGER_VERSION = "1.1.1"
RAW_BASE = "https://raw.githubusercontent.com/MrV2R/MiTemplateSub-XUI/main"
MANAGER_URL = RAW_BASE + "/theme-manager/install.sh"
PKG_BASE_URL = RAW_BASE + "/packages"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THEMES_DIR = os.path.join(ROOT, "themes")
PKG_DIR = os.path.join(ROOT, "packages")
REGISTRY = os.path.join(ROOT, "registry.json")

REQUIRED_FILES = ("index.html", "manifest.json")


def theme_files(theme_dir):
    """Every file that belongs in the package, sorted for a stable archive."""
    out = []
    for base, dirs, files in os.walk(theme_dir):
        dirs[:] = sorted(d for d in dirs if not d.startswith("."))
        for name in sorted(files):
            if name.startswith("."):
                continue
            full = os.path.join(base, name)
            out.append((full, os.path.relpath(full, theme_dir)))
    return out


def make_package(theme_dir, zip_path):
    """Write a deterministic zip: sorted entries, fixed timestamps."""
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for full, rel in theme_files(theme_dir):
            info = zipfile.ZipInfo(rel.replace(os.sep, "/"), date_time=(2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            with open(full, "rb") as fh:
                zf.writestr(info, fh.read())


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 16), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true",
                    help="verify packages match themes/ and registry checksums; write nothing")
    args = ap.parse_args()

    if not os.path.isdir(THEMES_DIR):
        sys.exit("themes/ not found next to this script")
    os.makedirs(PKG_DIR, exist_ok=True)

    packages, problems = [], []

    for tid in sorted(os.listdir(THEMES_DIR)):
        tdir = os.path.join(THEMES_DIR, tid)
        if not os.path.isdir(tdir):
            continue

        missing = [f for f in REQUIRED_FILES if not os.path.isfile(os.path.join(tdir, f))]
        if missing:
            problems.append("%s: missing %s" % (tid, ", ".join(missing)))
            continue

        try:
            with open(os.path.join(tdir, "manifest.json"), encoding="utf-8") as fh:
                manifest = json.load(fh)
        except (ValueError, OSError) as exc:
            problems.append("%s: manifest.json unreadable (%s)" % (tid, exc))
            continue

        name = manifest.get("name")
        version = manifest.get("version")
        if not name or not version:
            problems.append("%s: manifest needs both name and version" % tid)
            continue

        zip_path = os.path.join(PKG_DIR, tid + ".zip")

        if args.check:
            if not os.path.isfile(zip_path):
                problems.append("%s: packages/%s.zip is missing" % (tid, tid))
                continue
        else:
            make_package(tdir, zip_path)

        packages.append({
            "id": tid,
            "name": name,
            "description": manifest.get("description", ""),
            "type": manifest.get("type", "theme"),
            "latest": version,
            "versions": {version: {
                "url": "%s/%s.zip" % (PKG_BASE_URL, tid),
                "checksum": sha256(zip_path),
            }},
        })
        print("  %-18s v%-8s %s…" % (tid, version, packages[-1]["versions"][version]["checksum"][:12]))

    registry = {
        "version": REGISTRY_VERSION,
        "manager": {"version": MANAGER_VERSION, "url": MANAGER_URL},
        "packages": packages,
    }

    if args.check:
        with open(REGISTRY, encoding="utf-8") as fh:
            current = json.load(fh)
        if json.dumps(current, sort_keys=True) != json.dumps(registry, sort_keys=True):
            problems.append("registry.json is out of date — run this script without --check")
    else:
        with open(REGISTRY, "w", encoding="utf-8") as fh:
            json.dump(registry, fh, indent=2, ensure_ascii=False)
            fh.write("\n")

    print("")
    if problems:
        print("Problems:")
        for p in problems:
            print("  - " + p)
        sys.exit(1)

    print("%s packages%s." % (len(packages), " verified" if args.check else " written to registry.json"))


if __name__ == "__main__":
    main()
