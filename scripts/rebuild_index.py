# -*- coding: utf-8 -*-
"""扫描 notes/ 下的所有笔记目录，重建 notes/index.json 与离线回退数据。

用法（在仓库根目录执行）：
    python scripts/rebuild_index.py

以后新增笔记时，只需在 notes/ 下新建一个目录，放入：
    images/01.jpg, 02.jpg ...   （可选；原稿影像，按行文顺序编号）
    note.md                     （可选；识别整理的原文）
    intro.json                  （可选；介绍与元信息，可指定编号/标题/作者/分类）
缺少 intro.json / note.md / images/ 的笔记也会正常登记与展示，不会报错。
"""
import json
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NOTES = ROOT / "notes"

CATEGORIES = [
    {"name": "力学", "en": "MECHANICS", "color": "#1d1a14", "ink": "#e3c07a"},
    {"name": "电磁学", "en": "ELECTROMAGNETISM", "color": "#111c2e", "ink": "#8fc7e8"},
    {"name": "光学", "en": "OPTICS", "color": "#10201c", "ink": "#9fd9bd"},
    {"name": "热学与统计物理", "en": "THERMAL & STAT", "color": "#221620", "ink": "#e6a9a0"},
    {"name": "理论物理", "en": "THEORETICAL PHYSICS", "color": "#16142a", "ink": "#b9b4f2"},
]
IMG_EXT = {".jpg", ".jpeg", ".png", ".webp"}


def natural_key(name):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", name)]


def scan():
    entries = []
    if not NOTES.exists():
        return entries
    for d in sorted([p for p in NOTES.iterdir() if p.is_dir()], key=lambda p: natural_key(p.name)):
        slug = d.name
        intro_path = d / "intro.json"
        intro = {}
        if intro_path.exists():
            try:
                data = json.loads(intro_path.read_text(encoding="utf-8"))
                if isinstance(data, dict):
                    intro = data
            except Exception:
                intro = {}
        img_dir = d / "images"
        imgs = []
        if img_dir.is_dir():
            imgs = sorted(
                [p.name for p in img_dir.iterdir() if p.is_file() and p.suffix.lower() in IMG_EXT],
                key=natural_key,
            )
        md_path = d / "note.md"
        has_md = md_path.exists() and md_path.stat().st_size > 0

        entry = dict(intro)
        entry["slug"] = slug
        entry["title"] = entry.get("title") or slug
        entry["author"] = entry.get("author") or "待补充"
        entry["category"] = entry.get("category") or "未分类"
        entry["pages"] = len(imgs)
        entry["images"] = [f"images/{name}" for name in imgs]
        entry["hasIntro"] = bool(intro)
        entry["hasMarkdown"] = has_md
        entry["featured"] = bool(entry.get("featured", False))
        entries.append(entry)

    # 没有写编号的笔记自动顺延编号（在 intro.json 里写 "no" 可固定编号）
    used = set()
    for e in entries:
        no = str(e.get("no") or "").strip()
        if no:
            used.add(no)
    counter = 1
    for e in entries:
        no = str(e.get("no") or "").strip()
        if not no:
            while f"{counter:02d}" in used:
                counter += 1
            no = f"{counter:02d}"
            used.add(no)
        e["no"] = no
    entries.sort(key=lambda e: (str(e.get("no", "")), e.get("slug", "")))
    return entries


def main():
    entries = scan()
    manifest = {"updated": date.today().isoformat(), "categories": CATEGORIES, "notes": entries}
    (NOTES / "index.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"notes/index.json 已重建：{len(entries)} 篇笔记，{sum(e['pages'] for e in entries)} 页手稿")
    for e in entries:
        flags = []
        if e["hasIntro"]:
            flags.append("intro")
        if e["hasMarkdown"]:
            flags.append("md")
        if e["images"]:
            flags.append(f"{len(e['images'])} images")
        print(f"  NO.{e['no']}  {e['slug']}  [{' / '.join(flags) or '仅标题'}]")

    fallback = Path(__file__).resolve().with_name("build_fallback.mjs")
    if fallback.exists():
        try:
            subprocess.run(["node", str(fallback)], check=False)
        except Exception:
            print("提示：未找到 node，跳过离线回退数据生成（不影响线上访问）")


if __name__ == "__main__":
    main()
