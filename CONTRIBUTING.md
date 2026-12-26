# Contributing

Suggestions of papers, corrections, and links to official resources are welcome.

## Suggest a paper or a correction

The easiest way is an [issue](https://github.com/UniCAE/Awesome-Affective-Computing/issues/new/choose). Please give the title, a link to the paper, the venue and year, and the section of the survey in which the paper belongs.

The list favors works that are directly about affect, that represent a task or a line of methods, and that appeared at an established venue or are widely used. A new paper needs a sentence on what it adds to its section.

## Open a pull request

1. Edit the data, not the generated files:
   - `data/papers.json` holds one record per paper, in the order of the sections.
   - `data/datasets.json` holds the rows of the dataset table.
   - `references.bib` holds one entry per paper. Its key is the `id` of the record.
2. Run `python3 scripts/build.py`. It writes `README.md`, `DATASETS.md`, and the files `works.json`, `datasets.json`, and `bib.json` in `docs/assets/data/`, and it needs only the standard library of Python 3.9 or later.
3. Run `python3 scripts/build.py --check` before you commit.

A record looks like this:

```json
{
 "id": "zhao2023prompting",
 "name": "DFER-CLIP",
 "title": "Prompting Visual-Language Models for Dynamic Facial Expression Recognition",
 "authors": ["Zengqun Zhao", "Ioannis Patras"],
 "venue": "Proceedings of the British Machine Vision Conference",
 "label": "BMVC",
 "year": 2023,
 "section": "5.1.1",
 "modalities": ["V"],
 "paper": "https://arxiv.org/abs/2308.13382",
 "code": "https://github.com/zengqunzhao/DFER-CLIP"
}
```

- `name` is the short name of the method or dataset. Give it only if the title does not contain it.
- `modalities` lists what the work reads or produces: `T` text, `A` audio, `V` vision, `P` physiology and touch, `M` music. It is used in Sections 5 to 8.
- `code`, `project`, `data`, `model`, and `demo` are optional and point to resources of the authors.

## Preview the website

```bash
python3 -m http.server 8000 --directory docs
```

Then open <http://localhost:8000>.
