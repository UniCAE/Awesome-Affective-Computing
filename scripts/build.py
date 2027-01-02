#!/usr/bin/env python3
"""Generate README.md, DATASETS.md and the data of the website (docs/assets/data) from the files in data/.

    python3 scripts/build.py          write the files
    python3 scripts/build.py --check  report files that are out of date, and errors in the data

Only the standard library is used. Edit data/*.json and references.bib, not the generated files.
"""
import collections
import json
import re
import sys
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
REPO = "UniCAE/Awesome-Affective-Computing"
SITE = "https://unicae.github.io/Awesome-Affective-Computing/"
TITLE = "Cross-Modal Affective Computing: A Panoramic Survey"
DATE = "2026-12-26"
MOD = {"T": "text", "A": "audio", "V": "vision", "P": "physiology and touch", "M": "music"}
RES = ("code", "project", "data", "model", "demo")
CITATION = """@misc{fei2026crossmodal,
  title        = {Cross-Modal Affective Computing: A Panoramic Survey},
  author       = {Fei, Hao and Li, Bobo and Li, Fei and Zhang, Meishan and
                  Schuller, Bj{\\"o}rn W. and Cambria, Erik and Zhang, Min},
  year         = {2026},
  howpublished = {\\url{https://github.com/UniCAE/Awesome-Affective-Computing}}
}"""
FIGURES = {
    "4": ("foundations", "Fusion and alignment operators: feature and decision level, tensors, attention, representation alignment, and graphs."),
    "5": ("understanding", "One moment at three depths: recognition, fine-grained analysis, and reasoning."),
    "6": ("generation", "What each output channel has to preserve, who judges the emotion, and on which data works are compared."),
    "7": ("unified", "Four architectures, and where the inferred affect state is written out."),
    "8": ("interaction", "Interaction on a time scale from fractions of a second to months."),
    "9": ("applications", "Six applications: what a system reads, what it returns, and the evidence for it."),
    "10": ("challenges", "Six directions in the order of the affective loop, each with its evidence and a proposed test."),
}


def load():
    read = lambda name: json.loads((ROOT / "data" / name).read_text(encoding="utf-8"))
    return read("papers.json"), read("datasets.json"), read("sections.json")


def order(number):
    return [int(x) for x in number.split(".")]


def slug(heading):
    return re.sub(r"[^\w\- ]", "", heading.lower()).replace(" ", "-")


def md(text):
    return re.sub(r"([\[\]*_|<>])", r"\\\1", text)


def label(paper):
    return paper["label"] if re.search(r"\b(19|20)\d\d$", paper["label"]) else f"{paper['label']} {paper['year']}"


def entry(p):
    name = f" ({md(p['name'])})" if p.get("name") else ""
    links = "".join(f" [[{r}]({p[r]})]" for r in RES if p.get(r))
    star = ""
    m = re.fullmatch(r"https://github\.com/([\w.-]+/[\w.-]+?)/?", p.get("code", ""))
    if m:
        star = f" ![](https://img.shields.io/github/stars/{m[1]}?style=social&label=)"
    mods = f" <sub>{' · '.join(p['modalities'])}</sub>" if p.get("modalities") else ""
    return f"- **`{label(p)}`** [{md(p['title'])}]({p['paper']}){name}{links}{star}{mods}"


def check(papers, datasets, sections):
    errors, seen = [], set()
    ids = {p["id"] for p in papers}
    known = {c["no"] for c in sections["chapters"]}
    for c in sections["chapters"]:
        for s in c["sections"]:
            known |= {s["no"], *(t["no"] for t in s["tasks"])}
    for p in papers:
        for key in ("id", "title", "authors", "venue", "label", "year", "section", "paper"):
            if not p.get(key):
                errors.append(f"{p.get('id')}: missing {key}")
        if p["id"] in seen:
            errors.append(f"{p['id']}: appears twice")
        seen.add(p["id"])
        if p["section"] not in known:
            errors.append(f"{p['id']}: unknown section {p['section']}")
        for key in ("paper", *RES):
            if p.get(key) and not re.match(r"https?://\S+$", p[key]):
                errors.append(f"{p['id']}: malformed {key} link")
        if set(p.get("modalities", [])) - set(MOD):
            errors.append(f"{p['id']}: unknown modality")
    titles = collections.Counter(re.sub(r"\W", "", p["title"].lower()) for p in papers)
    errors += [f"title appears twice: {t}" for t, n in titles.items() if n > 1]
    errors += [f"dataset {d['name']}: unknown paper {d['id']}" for d in datasets if d["id"] not in ids]
    bib = set(re.findall(r"(?m)^@\w+\{([^,\s]+),", (ROOT / "references.bib").read_text(encoding="utf-8")))
    errors += [f"{k}: not in references.bib" for k in sorted(ids - bib)]
    errors += [f"{k}: in references.bib only" for k in sorted(bib - ids)]
    return errors


def readme(papers, datasets, sections):
    chapters = sections["chapters"]
    by = collections.defaultdict(list)
    for p in papers:
        by[p["section"]].append(p)
    for v in by.values():
        v.sort(key=lambda p: (-p["year"], p["title"].lower()))
    under = lambda no: [p for p in papers if p["section"] == no or p["section"].startswith(no + ".")]
    head = {c["no"]: c["title"] for c in chapters}
    anchor = lambda no, title: "#" + slug(f"{no} {title}")
    n, code = len(papers), sum(bool(p.get("code")) for p in papers)
    o = []
    w = o.append
    w("<!-- Generated by scripts/build.py from data/. Do not edit this file by hand. -->")
    w(f'<p align="center"><a href="{SITE}"><img src="assets/cover.webp" width="100%" alt="A woman and a robot face each other in a garden. Her words, voice, face, and pulse pass to an affect state between them, and the robot answers in speech."></a></p>\n')
    w('<h1 align="center">Cross-Modal Affective Computing<br><b>A Panoramic Survey</b></h1>\n')
    badge = lambda l, m, c, u: f'  <a href="{u}"><img src="https://img.shields.io/badge/{quote(l)}-{quote(str(m))}-{c}?style=flat-square" alt="{l}: {m}"></a>'
    w('<p align="center">')
    w('  <a href="https://awesome.re"><img src="https://awesome.re/badge-flat.svg" alt="Awesome"></a>')
    w(badge("website", "interactive", "2A62A3", SITE))
    w(badge("arXiv", "coming soon", "B8323A", "#citation"))
    w(badge("works", n, "22283A", "#contents"))
    w(badge("datasets", len(datasets), "4F7A34", "DATASETS.md"))
    w(badge("PRs", "welcome", "BF5A22", "CONTRIBUTING.md"))
    w(f'  <a href="https://github.com/{REPO}/stargazers"><img src="https://img.shields.io/github/stars/{REPO}?style=flat-square&color=D49A0C" alt="GitHub stars"></a>')
    w("</p>\n")
    w(f'<p align="center"><b><a href="{SITE}">Interactive website</a></b> &nbsp;|&nbsp; <a href="#contents">Reading list</a> &nbsp;|&nbsp; <a href="DATASETS.md">Datasets</a> &nbsp;|&nbsp; <a href="references.bib">BibTeX of all works</a> &nbsp;|&nbsp; <a href="#citation">Cite the survey</a></p>\n')
    w("---\n")
    w("## Introduction\n")
    w("People express affect through language, voice, face, body, and physiology. Affective computing builds systems that perceive these signals, produce them, and respond to them. This repository accompanies our survey, which reviews the field as one **affective loop**: an affect state is inferred from signals, expressed in signals, and changed by the response of a system. The loop yields four pillars.\n")
    w("| Pillar | Given | Produces | Works |\n|:--|:--|:--|--:|")
    for p in sections["pillars"]:
        w(f"| [**{p['name']}**]({anchor(p['ch'] + '.', head[p['ch']])}) | {p['given']} | {p['produces']} | {len(under(p['ch']))} |")
    w(f"\nThe list below contains the {n} works that the survey cites. Each work appears once, in the section that discusses it, and {code} works come with a link to code. The headings and their numbers are those of the survey. The [website]({SITE}) lets you play with the subject: move a face on the plane of valence and arousal, listen to one sentence in eleven moods, redraw a melody, or take turns with a speaker.\n")
    w("## Updates\n")
    w(f"- **{DATE}** &nbsp; A new interactive [website]({SITE}) on [emotion]({SITE}docs/emotion.html), [understanding]({SITE}docs/understanding.html), [generation]({SITE}docs/generation.html), [unified systems]({SITE}docs/unified.html), and [interaction]({SITE}docs/interaction.html), with all [works]({SITE}docs/library.html), [datasets]({SITE}docs/datasets.html), and [figures]({SITE}docs/figures.html).")
    w("- **2026-12-25** &nbsp; A new [timeline of the field](#overview) from 1995 to 2026, and revised figures.")
    w(f"- **2026-12-24** &nbsp; The list follows the new version of the survey: {n} works and {len(datasets)} datasets.\n")
    w("## Overview\n")
    cards = [("foundations", "Background and foundations", anchor("2.", head["2"])), ("understanding", "Understanding", anchor("5.", head["5"])), ("generation", "Generation", anchor("6.", head["6"])),
             ("unified", "Unified systems", anchor("7.", head["7"])), ("interaction", "Interaction", anchor("8.", head["8"])), ("outlook", "Applications and outlook", anchor("9.", head["9"]))]
    w('<p align="center">')
    for i, (f, t, a) in enumerate(cards):
        w(f'  <a href="{a}"><img src="assets/nav/{f}.webp" width="32%" alt="{t}"></a>' + ("<br>" if i == 2 else ""))
    w("</p>\n")
    w('<p align="center"><img src="assets/fig/timeline.webp" width="100%" alt="Timeline of the four pillars from 1995 to 2026, with the modalities, emotion labels, data, models, evaluation, and applications of each stage"><br><sub><b>Development of the field.</b> Time runs upward through four stages. Each axis shows representative works of one pillar, and its width follows the number of cited works per year. A filled dot marks a work on two or more modalities. The numbers in brackets are those of the reference list of the survey.</sub></p>\n')
    w("## Contents\n")
    w("- [Introduction](#introduction)\n- [Updates](#updates)\n- [Overview](#overview)")
    for c in chapters:
        if c["no"] == "4":
            w("- [3. Taxonomy and Formulation](#3-taxonomy-and-formulation)")
        w(f"- [{c['no']}. {head[c['no']]}]({anchor(c['no'] + '.', head[c['no']])}) `{len(under(c['no']))}`")
        for s in c["sections"]:
            k = len(under(s["no"]))
            if k:
                w(f"  - [{s['no']} {s['title']}]({anchor(s['no'], s['title'])}) `{k}`")
    w("- [Datasets and benchmarks](DATASETS.md)\n- [Authors](#authors)\n- [Citation](#citation)\n- [Contributing](#contributing)\n")
    w("**How to read an entry.** `venue and year`, title with a link to the paper, short name in parentheses when the title does not contain it, official resources, and the modalities that the work reads or produces: " + ", ".join(f"**{k}** {v}" for k, v in MOD.items()) + ".\n")
    top = '<p align="right"><a href="#contents">back to contents ↑</a></p>\n'
    for c in chapters:
        if c["no"] == "4":
            w("## 3. Taxonomy and Formulation\n")
            w("What is given and what is produced separates the four pillars. A work is placed by the research question that it asks about the affect state, whatever the form of its input and output.\n")
            w('<p align="center"><img src="assets/fig/taxonomy.webp" width="86%" alt="Taxonomy of the survey with four pillars, their tasks, and representative works"><br><sub>Taxonomy of the tasks with representative works. The numbers in brackets are those of the reference list of the survey.</sub></p>\n')
            w('<details>\n<summary><b>Twenty of the tasks in pictures</b></summary>\n<p align="center"><img src="assets/fig/tasks.webp" width="92%" alt="Illustrations of 20 tasks of understanding, generation, unified systems, and interaction"></p>\n</details>\n')
            w(top)
        w(f"## {c['no']}. {head[c['no']]}\n\n{c['text']}\n")
        if c["no"] in FIGURES:
            f, cap = FIGURES[c["no"]]
            w(f'<p align="center"><img src="assets/fig/{f}.webp" width="86%" alt="{cap}"><br><sub>{cap}</sub></p>\n')
        if by[c["no"]]:
            o.extend(map(entry, by[c["no"]]))
            w("")
        for s in c["sections"]:
            if not under(s["no"]):
                continue
            w(f"### {s['no']} {s['title']}\n")
            if s["text"]:
                w(f"*{s['text']}*\n")
            if by[s["no"]]:
                o.extend(map(entry, by[s["no"]]))
                w("")
            for t in s["tasks"]:
                if by[t["no"]]:
                    w(f"#### {t['no']} {t['title']}\n")
                    o.extend(map(entry, by[t["no"]]))
                    w("")
        w(top)
    w("## Datasets and Benchmarks\n")
    w(f"[DATASETS.md](DATASETS.md) lists {len(datasets)} datasets and benchmarks with their year, modalities, task, size, and affect annotation, in the order of the tasks of the survey. The [website]({SITE}docs/datasets.html) offers the same table with search and filters.\n")
    w("## Authors\n\n[**Hao Fei**](https://haofei.vip/), University of Oxford<br>\n**Bobo Li**, National University of Singapore<br>\n**Fei Li**, Wuhan University<br>\n**Meishan Zhang**, Harbin Institute of Technology (Shenzhen)<br>\n**Björn W. Schuller**, Technical University of Munich and Imperial College London<br>\n**Erik Cambria**, Nanyang Technological University<br>\n**Min Zhang**, Harbin Institute of Technology (Shenzhen)\n\nContact: [Hao Fei](mailto:haofei7419@gmail.com), [Bobo Li](mailto:libobo@nus.edu.sg)\n")
    w("## Citation\n\nIf this survey or the reading list helps your research, please cite:\n")
    w("```bibtex\n" + CITATION + "\n```\n")
    w("## Contributing\n")
    w("Suggestions of papers, corrections, and links to official code are welcome. Please open an [issue](https://github.com/" + REPO + "/issues/new/choose) or a pull request as described in [CONTRIBUTING.md](CONTRIBUTING.md).\n")
    return "\n".join(o)


def dataset_page(papers, datasets):
    by = {p["id"]: p for p in papers}
    o = ["<!-- Generated by scripts/build.py from data/. Do not edit this file by hand. -->", "# Datasets and Benchmarks\n",
         f"The {len(datasets)} datasets and benchmarks of the survey [*{TITLE}*](README.md), in the order of its tasks. The [website]({SITE}docs/datasets.html) offers the same table with search and filters.\n",
         "Modalities: **T** text, **A** audio, **V** vision, **P** physiology and touch, **M** music. VA(D): valence, arousal (and dominance). AU: action unit. A dagger (†) marks values taken from a later work instead of the original paper.\n"]
    groups = list(dict.fromkeys(d["group"] for d in datasets))
    o += [f"- [{g}](#{slug(g)}) `{sum(d['group'] == g for d in datasets)}`" for g in groups] + [""]
    for g in groups:
        o += [f"## {g}\n", "| Dataset | Year | Modality | Task | Size | Affect annotation | Section |", "|:--|:--|:--|:--|:--|:--|:--|"]
        for d in datasets:
            if d["group"] != g:
                continue
            p = by[d["id"]]
            extra = "".join(f" [[{r}]({p[r]})]" for r in ("data", "code", "project") if p.get(r))
            o.append(f"| [**{md(d['name'])}**]({p['paper']}){extra} | {d['year']} | {' '.join(d['modalities'])} | {md(d['task'])} | {md(d['size'])}{'†' if d['secondary'] else ''} | {md(d['annotation'])} | {d['section']} |")
        o.append("")
    o.append("[Back to the reading list](README.md)\n")
    return "\n".join(o)


def surname(author):
    t = author.split()
    i = len(t) - 1
    while i > 1 and t[i - 1][:1].islower():
        i -= 1
    return " ".join(t[i:])


def byline(paper):
    a = [surname(x) for x in paper["authors"]]
    return a[0] if len(a) == 1 else f"{a[0]} and {a[1]}" if len(a) == 2 else f"{a[0]} et al."


def compact(rows):
    return json.dumps(rows, ensure_ascii=False, separators=(",", ":")).replace("},{", "},\n{") + "\n"


def site_works(papers):
    """t title, b byline, a authors, y year, v venue, s section, m modalities, nm name; u paper, c code, and other links"""
    rows = []
    for p in papers:
        w = dict(id=p["id"], t=p["title"], b=byline(p), a=", ".join(p["authors"][:6]) + (" and others" if len(p["authors"]) > 6 else ""),
                 y=p["year"], v=p.get("label") or p.get("venue") or "", s=p["section"], m=p.get("modalities", []), u=p["paper"])
        w.update({k: p[r] for k, r in dict(nm="name", c="code", j="project", d="data", h="model", e="demo").items() if p.get(r)})
        rows.append(w)
    return compact(rows)


def site_bib():
    text = (ROOT / "references.bib").read_text(encoding="utf-8")
    return compact({m[1]: m[0].strip() for m in re.finditer(r"(?ms)^@\w+\{([^,\s]+),.*?^\}", text)})


def main():
    papers, datasets, sections = load()
    errors = check(papers, datasets, sections)
    if errors:
        sys.exit("\n".join(errors))
    files = {"README.md": readme(papers, datasets, sections), "DATASETS.md": dataset_page(papers, datasets), 
             "docs/assets/data/works.json": site_works(papers), "docs/assets/data/datasets.json": compact(datasets), "docs/assets/data/bib.json": site_bib()}
    stale = [f for f, text in files.items() if not (ROOT / f).exists() or (ROOT / f).read_text(encoding="utf-8") != text]
    if "--check" in sys.argv:
        if stale:
            sys.exit("out of date, run scripts/build.py: " + ", ".join(stale))
        print(f"{len(papers)} works and {len(datasets)} datasets, all files up to date")
        return
    for f in stale:
        (ROOT / f).parent.mkdir(parents=True, exist_ok=True)
        (ROOT / f).write_text(files[f], encoding="utf-8")
    print(f"{len(papers)} works, {len(datasets)} datasets; written: {', '.join(stale) or 'nothing'}")


if __name__ == "__main__":
    main()
