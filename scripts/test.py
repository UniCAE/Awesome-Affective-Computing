"""Offline consistency checks for the catalog and the generated pages."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json
import csv
import io
import re
import xml.etree.ElementTree as ET
import unittest

import build as b

ROOT = b.ROOT


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.assets = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.append(a["id"])
        if tag in ("img", "script", "link") and ("src" in a or "href" in a):
            self.assets.append(a.get("src", a.get("href")))


class Catalog(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.out = b.outputs()
        cls.readme = cls.out["README.md"]
        cls.markdown = {p.name: p.read_text(encoding="utf-8") for p in ROOT.glob("*.md")}

    def test_generated(self):
        for name, content in self.out.items():
            self.assertEqual((ROOT / name).read_bytes(), (content.rstrip()+"\n").encode("utf-8"), name)

    def test_bibliography(self):
        def fold(s):
            s = s.replace(chr(96)*2,"“").replace("''","”").replace("$^3$","³")
            return re.sub(r"[^a-z0-9³]", "", s.casefold())
        for p in b.papers:
            entry = b.bibtex[p["id"]]
            name = re.search(r"(?m)^\s*title\s*=\s*\{(.+)\},?$", entry)
            self.assertIsNotNone(name,p["id"])
            self.assertEqual(fold(name[1]), fold(p["title"]), p["id"])
            self.assertRegex(entry,r"(?m)^\s*author\s*=\s*\{[^}]+")
            self.assertNotRegex(p["authors"], r"[\\{}]", p["id"])
            self.assertTrue(entry.endswith('}'))
            self.assertEqual(entry.count('{'), entry.count('}'))
            self.assertIn(p["url"], self.readme)
            if p.get("preprint"):
                self.assertNotEqual(p["url"],p["preprint"])
                self.assertIn(p["preprint"],self.readme)

    def test_bibliography_downloads(self):
        paths = {b.bib_path(n) for n in [*b.chapters, *b.topics, "intro"]}
        self.assertEqual(paths, {p.relative_to(ROOT).as_posix()
                                for p in (ROOT/"data/by-section").glob("*.bib")})
        covered = set()
        for n in [*b.chapters, *b.topics, "intro"]:
            path = b.bib_path(n)
            self.assertIn("]("+path+")", self.readme)
            self.assertIn("]("+path+")", self.out["BIBLIOGRAPHY.md"])
            actual = (ROOT / path).read_text(encoding="utf-8").strip()
            entries = re.split(r"(?m)(?=^@\w+\{)", actual)[1:]
            ids = [e.partition("{")[2].partition(",")[0] for e in entries]
            expected = {p["id"] for p in b.papers if (n=="intro" and not p["sections"]) or
                        any(n==s or n==s.partition(".")[0] for s in p["sections"])}
            self.assertCountEqual(ids, expected, n)
            self.assertEqual(ids, [p["id"] for p in b.works(n)])
            for key, entry in zip(ids, entries):
                self.assertEqual(entry.strip(), b.bibtex[key], key)
            if n not in b.chapters:
                covered.update(ids)
        self.assertEqual(covered, set(b.by_id))

    def test_study_crosslinks(self):
        guide = self.out["BENCHMARKS.md"]
        topics = {n:self.readme.split(f"### {n} ", 1)[1].split('\n<a name="sec-', 1)[0]
                  for n in b.topics}
        for item in b.studies:
            anchor = b.study_id(item)
            row = next(line for line in guide.splitlines() if f'name="{anchor}"' in line)
            expected = {s for key in item["papers"] for s in b.by_id[key]["sections"]}
            self.assertCountEqual(re.findall(r"\[§([0-9.]+)\]", row), expected, item["name"])
            backlinks = {n for n, body in topics.items() if f"(BENCHMARKS.md#{anchor})" in body}
            self.assertEqual(backlinks, expected, item["name"])
            for key in item["papers"]:
                self.assertIn(b.by_id[key]["url"], row)

    def test_section_membership(self):
        actual = {}
        current = "intro"
        all_rows = []
        for line in self.readme.splitlines():
            if line.startswith("### "):
                n, name = line.split(maxsplit=2)[1:]
                self.assertEqual(b.topics[n],name)
                self.assertNotIn(n,actual)
                current = n
                actual[n] = []
            if line.startswith("- "+chr(96)):
                actual.setdefault(current,[]).append(line)
                all_rows.append(line)
        self.assertEqual(list(actual), ["intro",*b.topics])
        self.assertEqual(len(all_rows),sum(max(1,len(p["sections"])) for p in b.papers))
        for n, listed in actual.items():
            ids = [p["id"] for p in b.papers if n in p["sections"] or
                   (n=="intro" and not p["sections"])]
            self.assertCountEqual(listed, [b.row(b.by_id[k]) for k in ids])
            self.assertEqual(listed, [b.row(p) for p in b.works(n)])
        for k, n in b.guide["background"].items():
            tail=self.readme.split(f"### {n} ",1)[1].split('\n<a name="sec-',1)[0]
            self.assertIn("**Related background**",tail)
            self.assertIn(b.by_id[k]["url"],tail)

    def test_markdown(self):
        names = {k:set(re.findall(r'<a name="([^"]+)"></a>', text)) for k,text in self.markdown.items()}
        for path, text in self.markdown.items():
            self.assertEqual(text.count('<a name="'),len(names[path]))
            urls = re.findall(r'(?:src|href)="([^"]+)"',text)
            urls += re.findall(r'\]\(((?:[^\s()]+|\([^()\s]*\))+)\)',text)
            for url in urls:
                parts = urlsplit(url)
                if parts.scheme:
                    b.check_url(url)
                    continue
                target = parts.path or path
                self.assertTrue((ROOT/target).is_file(), f"{path} -> {url}")
                self.assertTrue((ROOT/target).resolve().is_relative_to(ROOT))
                self.assertFalse(target.startswith(('.work/','.git/')))
                if parts.fragment:
                    self.assertIn(parts.fragment, names[target], path)
        for link_group in b.official.values():
            for name, url in link_group.items():
                if name != 'source':
                    self.assertIn("]("+url+")", self.readme)

    def test_explorer(self):
        doc = self.out["index.html"]
        page = Page()
        page.feed(doc)
        self.assertEqual(len(page.ids),len(set(page.ids)))
        self.assertFalse(page.assets, "Explorer assets must be embedded")
        self.assertNotRegex(doc, r"__[A-Z]+__")
        text=doc.split('<script id="records" type="application/json">',1)[1].split('</script>',1)[0]
        data=json.loads(text)
        for k,x in (("papers",b.papers),("topics",b.topics),("bib",b.bibtex),("links",b.official)):
            self.assertEqual(data[k],x)
        self.assertEqual(sum(len(g["items"]) for g in data["studies"]),b.n_records)
        roles=Counter(p for g in data["studies"] for item in g["items"] for p in item["papers"])
        self.assertTrue(set(roles)<=b.by_id.keys())

    def test_table(self):
        rows = list(csv.DictReader(io.StringIO(self.out["data/catalog.tsv"]), delimiter="\t"))
        self.assertEqual(len(rows), len(b.papers))
        for r, p in zip(rows, b.papers):
            self.assertEqual(r["Title"], p["title"])
            self.assertEqual(int(r["Reference"]),p["number"])
            self.assertEqual(r["BibTeX key"],p["id"])
            self.assertEqual(r["Cited on pages"],", ".join(map(str,p["pages"])))
            self.assertEqual(r["Paper"],p["url"])

    def test_art(self):
        for p in (ROOT/'assets').rglob('*.svg'):
            tree=ET.parse(p)
            ids = [node.attrib['id'] for node in tree.iter() if 'id' in node.attrib]
            self.assertEqual(len(ids),len(set(ids)))
            for node in tree.iter():
                self.assertFalse(node.tag.endswith("script"))
                if "href" in node.attrib:
                    self.assertIn(node.attrib['href'].removeprefix('#'),ids)
        for p in (ROOT/'assets').rglob('*.png'):
            self.assertIn(p.name,self.readme+self.out["SURVEY.md"])
            self.assertTrue(p.read_bytes().startswith(b'\x89PNG\r\n\x1a\n'))


if __name__ == "__main__":
    unittest.main(verbosity=2)
