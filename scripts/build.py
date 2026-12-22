"""Generate every public reading surface. Run from anywhere with Python 3.10+."""
from pathlib import Path
from collections import Counter
from urllib.parse import urlsplit
import argparse
import csv
import io
import json
import re
from art import assets

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
KINDS = ("code", "data", "project", "model", "demo")


def obj(pairs):
    out = {}
    for k, v in pairs:
        if k in out:
            raise ValueError(f"Duplicate JSON key: {k}")
        out[k] = v
    return out


def read(file):
    return json.loads((DATA / file).read_text(encoding="utf-8"), object_pairs_hook=obj)


def require(test, msg):
    if not test:
        raise ValueError(msg)


def check_url(u):
    value = urlsplit(u)
    require(value.scheme == "https" and "." in value.netloc and not value.username
            and u.count("(") == u.count(")") and not re.search(r'[\s<>"]', u), f"Invalid public URL: {u}")


guide = read("guide.json")
chapters = guide["chapters"]
topics = read("topics.json")
resources = read("benchmarks.json")
studies = [item for group in resources.values() for item in group["items"]]
papers = read("papers.json")
by_id = {p["id"]: p for p in papers}
year_order = sorted(papers, key=lambda p: (-p["year"], p["title"].casefold()))
bib = (DATA / "references.bib").read_text(encoding="utf-8")
entries = re.split(r"(?m)(?=^@\w+\{)", bib.strip())[1:]
bibtex = {e.split("{", 1)[1].split(",", 1)[0]: e.strip() for e in entries}
official = {}
for file in sorted(DATA.glob("links-*.json")):
    new = read(file.name)
    require(not (new.keys() & official.keys()), f"Repeated work in {file}")
    official.update(new)

def works(n):
    def contains(p):
        if n == "intro":
            return not p["sections"]
        return any(s == n or s.startswith(n + ".") for s in p["sections"])
    return [p for p in year_order if contains(p)]


def study_sections(item):
    """Follow citations in the source papers, even across study groups."""
    return [n for n in topics if any(n in by_id[k]["sections"] for k in item["papers"])]


def study_id(item):
    return "study-" + item["papers"][0].lower()


def studies_for(n):
    keys = {p["id"] for p in works(n)}
    return [item for item in studies if keys.intersection(item["papers"])]


def check():
    require(set(guide["questions"]) == set(topics), "Missing or extraneous topic introduction")
    require(len(papers) == len(by_id) == len(entries) and set(bibtex) == set(by_id),
            "Duplicate or unmatched BibTeX records")
    for f in ("number", "title", "url", "doi"):
        vals = [str(p[f]).casefold() for p in papers if p[f]]
        require(len(vals) == len(set(vals)), f"Duplicate {f}")
    require({p["number"] for p in papers} == set(range(1, len(papers)+1)), "Citation numbers")
    for p in papers:
        key = p["id"]
        require(re.fullmatch("[A-Za-z0-9]+", key), key)
        require(all(p[x] for x in ("authors", "title", "label", "venue", "kind", "number")), key)
        require(isinstance(p["year"], int) and p["kind"] in
                ["Technical report", "Preprint", "Published", "Accepted"], key)
        require(len(set(p["sections"])) == len(p["sections"]) and set(p["sections"]) <= topics.keys(), key)
        require(p["pages"] and p["pages"] == sorted(set(p["pages"])) and
                all(isinstance(n,int) and n>0 for n in p["pages"]), f"Check pages: {key}")
        check_url(p["url"])
        if p.get("preprint"):
            check_url(p["preprint"])
        entry = bibtex[key].replace(r"\_", "_")
        require("url = {" + p["url"] + "}" in entry and "year = {" + str(p["year"]) + "}" in entry,
                f"URL or year differs in BibTeX: {key}")
        require(not p["doi"] or ("doi = {" + p["doi"] + "}").casefold() in entry.casefold(), f"DOI differs: {key}")
    require(set(guide["background"]) == {p["id"] for p in works("intro")} and
            set(guide["background"].values()) <= topics.keys(), "Missing background mapping")
    for k, links in official.items():
        require(k in by_id and set(links) <= set(KINDS) | {"source"}
                and "source" in links and len(links) >= 2, f"Invalid resource entry {k}")
        for u in links.values():
            check_url(u)
    for n in topics:
        require(n.split(".")[0] in chapters and works(n), f"Unpopulated {n}")
    for r in studies:
        require(r["papers"] and set(r["papers"]) <= by_id.keys(), r["name"])
        require(len(set(r["papers"])) == len(r["papers"]), r["name"])
    require(len({study_id(r) for r in studies}) == len(studies), "Repeated study anchor")
    for name, ss, ids, _ in guide["routes"]:
        require(set(ss) <= topics.keys() and set(ids) <= by_id.keys(), name)


def md(s):
    return re.sub(r"([*_\[\]|])", r"\\\1", s)


def anchor(n):
    return "sec-" + n.replace(".", "-")


def section(n, full=False, other=False):
    return f"[§{n}" + (" " + topics[n] if full else "") + "](" + ("README.md" if other else "") + "#" + anchor(n) + ")"


def smallname(k):
    p = by_id[k]
    if k in ("X63", "G021", "G070"): return {"X63": "LISTEN", "G021": "Video2Music", "G070": "REACT 2025"}[k]
    if p.get("alias"):
        return p["alias"].split(" · ")[0]
    if ":" in p["title"] and len(p["title"].split(":")[0]) <= 24:
        return p["title"].split(":")[0]
    return {"G066": "Learning to Listen", "NS21": "Addressee recognition",
            "X13": "CREMA-D", "U040": "EmoMM"}.get(k, p["title"])


def paper_link(k, title=None):
    return f'[{md(title or smallname(k))}]({by_id[k]["url"]})'


def buttons():
    actions = [
        ("home", "UniCAE", guide["series"]), ("survey", "Survey guide", "SURVEY.md"),
        ("search", "Explorer", "#explorer"), ("data", "Benchmarks", "BENCHMARKS.md"),
        ("bib", "BibTeX", "data/references.bib"), ("add", "Contribute", "CONTRIBUTING.md")
    ]
    return '<p align="center">\n' + "\n".join(
        f'  <a href="{target}"><img src="assets/nav/{key}.svg" height="31" alt="{title}"></a>'
        for key, title, target in actions) + "\n</p>"


def links_for(k):
    item = official.get(k, {})
    return " · ".join(f'[{x.title()}]({item[x]})' for x in KINDS if x in item)


def row(p):
    links = " · ".join(filter(None, (f'[arXiv]({p["preprint"]})' if p.get("preprint") else "", links_for(p["id"]))))
    name = f'**{md(p["alias"])}** · ' if p.get("alias") else ""
    if p["id"] in guide["background"]:
        links = " · ".join(filter(None, [links, "Related " + section(guide["background"][p["id"]])]))
    return f'- `{p["label"]} {p["year"]}` {name}{paper_link(p["id"], p["title"])}' + (" · " + links if links else "")


def picture(key, alt, w=810):
    return f'<p align="center"><img src="assets/figures/{key}.png" width="{w}" alt="{alt}"></p>'


stats = Counter(k for d in official.values() for k in d if k != "source")
n_records = len(studies)
chapter_size = {n: len(works(n)) for n in chapters}
reading_count = sum(len(p["sections"]) for p in papers)
total = len(papers)


def bib_path(n):
    return "data/by-section/" + ("background" if n == "intro" else n) + ".bib"


def bib_link(n):
    count = len(works(n))
    return f"[BibTeX · {count} {'work' if count == 1 else 'works'}]({bib_path(n)})"


def bibliography():
    b = ["# BibTeX by survey section", "",
         "[Browse the papers](README.md#index) · [Complete bibliography](data/references.bib) · [Citation numbers and pages](data/catalog.tsv)", "",
         f"Choose a chapter or subsection below. Each file uses the survey’s citation keys. Entries are sorted by year, newest first, then by title. On GitHub, open the file and select **Download raw file**.", "",
         f"The full bibliography contains **{total} distinct works**. Each chapter file includes a paper only once, even if several subsections cite it. Use the full file or the [offline explorer](index.html) to avoid duplicate keys when combining topics.", "",
         "**Code** and **Data** count papers with links to those resources. **Studies** counts entries in the [study guide](BENCHMARKS.md) whose source papers appear in the section. Some studies have more than one source.", ""]
    for n, (title, _, _, _) in chapters.items():
        b += [f"## {n}. {title}", "",
              "| Survey section | Papers | Code | Data | Studies | BibTeX |",
              "| :-- | --: | --: | --: | --: | :-- |"]
        for s in [n, *(x for x in topics if x.startswith(n + "."))]:
            title_link = section(s, True, True) if s != n else f"[**Full chapter**](README.md#{anchor(n)})"
            pp = works(s)
            counts = Counter(k for p in pp for k in official.get(p["id"], {}))
            b.append(f"| {title_link} | {len(pp)} | {counts['code']} | {counts['data']} | {len(studies_for(s))} | [{s}.bib]({bib_path(s)}) |")
        b.append("")
    b += ["## Background reading", "",
          f"[Background papers](README.md#intro) appear outside the numbered subsections. {bib_link('intro')}", "",
          "[Return to the collection](README.md#top)", ""]
    return "\n".join(b)


def readme():
    lead = f"""<a name="top"></a>

<p align="center"><a href="{guide['series']}"><img width="100%" src="assets/cover.svg" alt="UniCAE · Cross-Modal Affective Computing"></a></p>

<h1 align="center">Awesome Cross-Modal Affective Computing</h1>

<p align="center">
  Companion to <a href="SURVEY.md"><strong>{guide['title']}</strong></a><br>
  <a href="https://haofei.vip/research/">Hao Fei</a> &nbsp;·&nbsp; <a href="{guide['series']}">UniCAE research series</a>
</p>

{buttons()}

<p align="center"><strong>{total} works</strong> &nbsp;·&nbsp; {len(topics)} survey topics &nbsp;·&nbsp; {stats['code']} code entries &nbsp;·&nbsp; {n_records} datasets, benchmarks and study designs</p>

*“That went well.”* An architect welcomes the approval of a proposal, then pauses when he learns that his own design needs another revision. An analyst wants to identify the object of his praise. An animator needs to preserve the hesitation. A conversational assistant needs to decide whether to ask about it in front of the team.

This collection follows those decisions across language, speech, images, music, faces, body motion and physiology. It covers the studies behind the [survey](SURVEY.md), with links to research materials where available.

**{guide['edition']} · Survey v2.** [Topics](#index) · [Reading routes](#routes) · [Timeline](SURVEY.md#timeline) · [Study guide](BENCHMARKS.md) · [BibTeX by section](BIBLIOGRAPHY.md) · [Citation](#citation)

<a name="index"></a>

## Browse by survey section

<p align="center">"""
    b=[lead]
    for n, (_,name,_,_) in chapters.items():
        b.append(f'  <a href="#{anchor(n)}"><img src="assets/nav/{n}.svg" width="246" alt="§{n} {name} · {chapter_size[n]} works"></a>')
        if n == "4":
            b.append("  <br>")
    b+=["</p>", "", "| Chapter | Topics |", "| :-- | :-- |"]
    for n, (_,name,_,_) in chapters.items():
        ll = " · ".join(section(x, True) for x in topics if x.split(".")[0]==n)
        b.append(f"| [**{name}**](#{anchor(n)}) | {ll} |")
    b+=["", f"**[Background reading](#intro)** includes the {len(works('intro'))} works cited only in the introduction or appendices. A paper appears under every subsection that cites it. Chapter totals count each work once per chapter. Links marked **Related background** are editorial suggestions outside those counts.",
        "",'<a name="routes"></a>', "", "## Reading routes", "",
        "| Start with a task | Follow the survey | Compare these works |", "| :-- | :-- | :-- |"]
    for name,ss,ids,_ in guide["routes"]:
        b.append("| "+ name + " | "+" → ".join(section(x) for x in ss)+" | "+" · ".join(paper_link(k) for k in ids)+" |")
    b.extend(["",'<a name="explorer"></a>', "", "## Search and export", "",
              "**[Offline explorer](index.html)** · On GitHub, open this file and choose **Download raw file**, then open the saved HTML in your browser. It includes the full index and BibTeX. Search by title, author, model, venue or citation number. Filter by section, year and available materials. Export the results or a selection of papers. Try **#21** for AvaMERG and open **Study guide** on its card to see what the benchmark measures.",
              "",'<details><summary>Preview the explorer at §5.1</summary>',"",
              '<p align="center"><a href="index.html"><img width="100%" src="assets/explorer.png" alt="The offline explorer with the 23 papers on multimodal empathetic dialogue and emotional support"></a></p>',"","</details>",
              "",f"[All references](data/references.bib) · [Citation numbers and pages](data/catalog.tsv) · [Paper metadata](data/papers.json) · [Resource guide](BENCHMARKS.md) · [Add a paper or fix a link](CONTRIBUTING.md)",
              "",f"Entries below are ordered by year, then title. The title opens the paper. There are supplementary materials for {len(official)} works, with {stats['code']} code, {stats['data']} data, {stats['project']} project, {stats['model']} model and {stats['demo']} demo links. An **arXiv** link beside a published title opens an author version. Some datasets require a research agreement. A missing link means the collection has no verified entry for it yet.",
              "",'<a name="intro"></a>', "", "## Background reading","",bib_link("intro"),"", *[row(p) for p in works("intro")]])
    for n,(name,_,line,fig) in chapters.items():
        b.extend(["",f'<a name="{anchor(n)}"></a>',"",f"## {n}. {name}","",line,"",
                 picture(fig, "Survey overview of "+name.lower()), "",
                 " · ".join(section(x) for x in topics if x.split(".")[0]==n)+" · "+bib_link(n)+" · [All topics](#index)"])
        for x,title in topics.items():
            if not x.startswith(n+"."):
                continue
            pp=works(x)
            b.extend(["",f'<a name="{anchor(x)}"></a>',"",f"### {x} {title}","",
                      guide["questions"][x]+" · "+bib_link(x),"",*[row(p) for p in pp],""])
            related = [paper_link(k,by_id[k]["title"]) for k,s in guide["background"].items() if s == x]
            if related:
                b.extend(["**Related background** · " + " · ".join(related), ""])
            study_links = [f"[{md(r['name'])}](BENCHMARKS.md#{study_id(r)})" for r in studies_for(x)]
            if study_links:
                b.extend(["**Study guide** · " + " · ".join(study_links), ""])
            b.append(f"[↑ Chapter {n}](#{anchor(n)}) · [All topics](#index)")
    b+=["",'<a name="citation"></a>',"","## Citation","",
         "Please cite the original studies you use. Choose a [chapter or subsection](BIBLIOGRAPHY.md) or use the [full bibliography](data/references.bib) for one entry per work. The companion survey is a working manuscript. Its [reading guide](SURVEY.md) links to the UniCAE research series for publication updates.",
        "","## Contributions and acknowledgments","",
        "We welcome missing papers, corrections and links to official releases. See [how to contribute](CONTRIBUTING.md). Each linked project retains its own license and access conditions.",
        "", "The layout draws inspiration from [Awesome Video World Models](https://github.com/vid-gen/awesome-video-world-model), [Awesome MCoT](https://github.com/yaotingwangofficial/Awesome-MCoT) and [Awesome AVI](https://github.com/JavisVerse/Awesome-AVI).",
        "", "[Back to top](#top)",""]
    return "\n".join(b)


def benchmarks():
    b = ["# Datasets, benchmarks and study designs","",
         "[Literature](README.md#index) · [Survey guide](SURVEY.md) · [Structured data](data/benchmarks.json)","",
         f"These {n_records} entries follow Appendix B of the survey. Choose the unit you want to study, then check whose judgment supplies the reference. The final column suggests a comparison for a new study. For replication, follow the original split and scoring rules.",
         "", "Names link to papers. Section numbers show where the survey cites the papers in that row. **Data** can lead to an application or a project’s access instructions. Some rows describe experiments with participants and have no downloadable dataset. For tasks involving people, consult the original study’s consent and reuse conditions.",
         "",'<a name="groups"></a>',"","## Find a task",""]
    for i,(g,v) in enumerate(resources.items(),1):
        b.append(f"- [{g}](#group-{i}) · {len(v['items'])}")
    for i,(g,v) in enumerate(resources.items(),1):
        b+=["",f'<a name="group-{i}"></a>',"",f"## {g}","",
            "| Resource or study | Sampling unit | Reference or condition | Suggested comparison |",
            "| :-- | :-- | :-- | :-- |"]
        for r in v["items"]:
            k,*more = r["papers"]
            ln = f'<a name="{study_id(r)}"></a>**' + paper_link(k,r["name"])+"**"
            for m in more:
                ln+=" · "+paper_link(m, smallname(m))
            extra = links_for(k)
            if extra: ln+="<br>"+extra
            ln+="<br>"+" · ".join(section(s, other=True) for s in study_sections(r))
            b.append(f'| {ln} | {r["unit"]} | {r["reference"]} | {r["compare"]} |')
        b.extend(["","[↑ All groups](#groups) · [Literature](README.md#index)"])
    return "\n".join(b)+"\n"


def survey():
    b = [f"# {guide['title']}", "",
         f"**[Hao Fei](https://haofei.vip/research/)** · [UniCAE research series]({guide['series']}) · Working manuscript, v2 · {guide['edition']}", "",
         "[All papers](README.md#index) · [Study guide](BENCHMARKS.md) · [Offline explorer](index.html) · [BibTeX by section](BIBLIOGRAPHY.md)", "",
         "This guide follows the draft’s section numbers. The research series links to the public projects. The working PDF is separate from this collection.", "",
         "## One sentence, three research problems", "",
         "In both recordings the architect says “That went well.” The first ends with an unqualified success. In the second, the team succeeds but the architect has more work to do. The words make sense in both recordings. The pause and the listener’s response distinguish the two situations.", "",
         picture("opening", "Two deliveries of one sentence, with examples of interpretation, animation and action"), "",
         "| Question | Information to preserve | Where to look |", "| :-- | :-- | :-- |",
         "| What did the speaker approve of? | The holder, object and scope of the opinion | "+section("3.2",True,True)+" |",
         "| How should a portrait deliver the line? | The pause, facial movement and identity of the speaker | "+section("4.5",True,True)+" |",
         "| Should the system offer help? | Evidence for a strategy and the recipient’s preferences | "+section("5.1",True,True)+" |",
         "| Who should hear a reply? | The current addressee and the audience | "+section("6.2",True,True)+" |", "",
         '<a name="timeline"></a>', "", "## Research timeline", "",
         picture("history","Selected developments in perception, synthesis and interaction from the 1990s onward"), "",
         "The examples below trace changes in what an experiment asks a model to do. Years refer to the versions cited in the survey.","",
         "| Year | Study | What to look for |","| :-- | :-- | :-- |"]
    steps=[
        ("X01","Affective computing","How feelings enter the design of computing systems."),
        ("U019","Audiovisual recognition","How a voice and a face supply complementary evidence."),
        ("S001","Kismet","How a robot’s display shapes an exchange."),
        ("G026","Speaking styles","How to interpolate between different speaking styles."),
        ("X11","IEMOCAP","How acted encounters yield several judgments for one turn."),
        ("S004","SimSensei","How a virtual interviewer responds to behavior."),
        ("G001","SentiCap","How to choose when a caption expresses sentiment."),
        ("U021","Tensor Fusion Network","How products of features encode cross-modal interactions."),
        ("G027","Global style tokens","How a reference voice controls synthesis."),
        ("X55","Multimodal Transformer","How attention relates signals with different sampling rates."),
        ("X25","MEAD","How a facial performance varies across emotions, intensities and views."),
        ("X54","ArtEmis","How a viewer explains an emotional response to art."),
        ("G066","Learning to Listen","How a speaker’s performance can elicit multiple appropriate reactions."),
        ("X21","DiaASQ","How opinions are linked across turns in a dialogue."),
        ("X22","PanoSent","How an opinion, its holder and its grounds enter the same record."),
        ("X44","AvaMERG","How speech, language and an avatar convey a reply."),
        ("X35","RESCUE-Bench","How the intended recipient changes a support decision.")]
    for key,name,note in sorted(steps, key=lambda e: by_id[e[0]]["year"]):
        b.append(f"| {by_id[key]['year']} | {paper_link(key,name)} | {note} |")
    b+=["","## Six ways through the literature",""]
    for name,ss,ids,point in guide["routes"]:
        b.extend(["### "+name,"",point,""," → ".join(section(x,True,True) for x in ss),""])
        for k in ids:
            b.append("- "+paper_link(k,by_id[k]["title"]))
        b.append("")
    b+=["## UniCAE research projects","",
        "The series connects structured opinions, emotional speech and facial behavior with systems that respond to another person.", "",
        "| Project | Focus | Materials |","| :-- | :-- | :-- |"]
    for k,name,detail,challenge in [
        ("X21","DiaASQ","Opinions in dialogue",""),
        ("X22","PanoSent","Conversational sentiment and rationales","https://panosent.github.io/MM25-challenge/"),
        ("X43","EmpathyEar","Avatar-based empathetic dialogue",""),
        ("X44","AvaMERG","Text, speech and visual responses","https://avamerg.github.io/MM25-challenge/"),
        ("X57","EmoAva","Expressions generated from text","")]:
        ll=links_for(k)
        if challenge:
            ll+=f" · [Challenge]({challenge})"
        b.append(f"| {paper_link(k,name)} | {detail} | {ll} |")
    b+=["","## How the collection is organized","",
        f"The {len(topics)} numbered topics match the subsections of Chapters 2–7. Together they contain {reading_count} paper placements. A paper can contribute to more than one question. The [background list](README.md#intro) keeps works that appear only outside those subsections. The explorer and BibTeX file contain {total} unique records.","",
        "Some studies use one channel to isolate a mechanism, such as the choice of a support strategy in text. The guide places them beside multimodal systems that use the same mechanism. Section membership indicates where a study is discussed, not a claim about its input modalities.","",
        "The publication label follows the version in the bibliography. An additional arXiv link points to an author version that may differ from the publication. Sampling units and comparisons in the [study guide](BENCHMARKS.md) help readers judge whether two reported results are comparable.","",
        "The illustrated scenes are fictional examples from the survey. The scene artwork was generated with an OpenAI image model via Oxford Lagrange. Labels and diagrams were typeset separately. The examples do not depict research participants.","",
        "[Return to the collection](README.md#top)",""]
    return "\n".join(b)


def explorer(cover):
    # Inline the data, CSS and art so the downloaded file also works on file://.
    face = cover[cover.index("<defs>"):cover.index('<g font-family="Arial, Helvetica, sans-serif">')]
    illustration = '<svg viewBox="592 26 690 348" xmlns="http://www.w3.org/2000/svg">' + re.sub(
        r'<rect width="1280".*?/>', '', face) + '</svg>'
    record = dict(papers=papers, topics=topics, chapters=chapters, guide=guide, kinds=KINDS,
                  studies=[dict(group=k,**v) for k,v in resources.items()], links=official, bib=bibtex)
    source = Path(__file__).parent
    html = (source/"explorer.html").read_text(encoding="utf-8")
    encoded = json.dumps(record,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    return html.replace("__ILLUSTRATION__",illustration).replace(
        "__APP__",(source/"explorer.js").read_text(encoding="utf-8")).replace("__RECORDS__",encoded)


def table():
    stream = io.StringIO()
    writer = csv.writer(stream, delimiter="\t", lineterminator="\n")
    writer.writerow(["Reference", "Survey sections", "Cited on pages", "Name or keyword", "Title",
                     "Venue", "Year", "Version", "Authors", "Paper", "Author version",
                     *[k.title() for k in KINDS], "DOI", "BibTeX key"])
    for p in papers:
        item = official.get(p["id"], {})
        row = [p["number"], " / ".join(p["sections"]) or "Background",
               ", ".join(map(str,p["pages"])), p.get("alias",""), p["title"],
               p["label"], p["year"], p["kind"], p["authors"], p["url"],
               p.get("preprint",""), *[item.get(k, "") for k in KINDS], p["doi"], p["id"]]
        require(not any(str(z).startswith(("=", "+", "-", "@", "\t", "\r")) for z in row), p["id"])
        writer.writerow(row)
    return stream.getvalue()


def outputs():
    check()
    result = assets(chapters, chapter_size)
    result.update({"data/catalog.tsv": table(), "README.md": readme(), "BENCHMARKS.md": benchmarks(), "SURVEY.md": survey(),
                   "BIBLIOGRAPHY.md": bibliography(), "index.html": explorer(result["assets/cover.svg"])})
    for n in [*chapters, *topics, "intro"]:
        result[bib_path(n)] = "\n\n".join(bibtex[p["id"]] for p in works(n))
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Validate inputs and compare generated files without writing")
    args = parser.parse_args()
    stale=[]
    for name,source in outputs().items():
        dest=ROOT/name
        data=(source.rstrip()+"\n").encode("utf-8")
        if args.check:
            if not dest.exists() or dest.read_bytes()!=data:
                stale.append(name)
        else:
            dest.parent.mkdir(parents=True,exist_ok=True)
            dest.write_bytes(data)
    if stale:
        raise SystemExit("Run python3 scripts/build.py to refresh: "+", ".join(stale))
    print(f"{total} works | {len(topics)} topics | {reading_count} placements | {n_records} studies | {len(official)} works with resources")
