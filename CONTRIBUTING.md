# Contributing to Awesome Cross-Modal Affective Computing

A useful suggestion connects a research question to a paper and an identifiable resource. We welcome new papers, corrected publication records, official code or data releases and reports of broken links.

## Suggest a paper

Open a **Paper suggestion** issue or a pull request. Include the title, publication status, a stable link and the most relevant [survey subsection](README.md#index). In one sentence, describe which signals are observed, generated or used as feedback. For a dataset, tell us what one example contains and who provides the judgment.

A paper can belong to more than one subsection. Explain the distinct role it plays in each. A single-channel work can clarify a component used in a cross-modal system. State that relationship explicitly.

## Correct a link

Use **Correction or resource** and include the section, paper title and proposed replacement. Prefer the publisher, an author-maintained repository, a project website or a dataset page with access terms. For a code release, include a page connecting the repository to the paper. Please keep access tokens, private messages, participant data and restricted files out of issues and pull requests.

## Edit the catalog

The site and reading lists are generated from small, versioned files.

| File | What to edit |
| :-- | :-- |
| [data/papers.json](data/papers.json) | One record per work. Keep the BibTeX key as `id`, use the final publication when available and retain the draft reference number in `number`. The `pages` array lists the draft pages where the work is cited. |
| [data/references.bib](data/references.bib) | Full bibliography with the same keys, years and primary URLs. Use one entry per work with fields in the existing format. |
| [data/topics.json](data/topics.json) | Exact subsection numbers and headings, in survey order. |
| [data/guide.json](data/guide.json) | Chapter summaries, questions, reading routes and editorial links from background papers. |
| [data/benchmarks.json](data/benchmarks.json) | Sampling units, observations and proposed comparisons. The first key in each study’s `papers` list identifies its main source. Include related papers only when they contribute to that study. The section links come from the cited papers. |
| [Understanding](data/links-understanding.json), [generation](data/links-generation.json) and [interaction](data/links-interaction.json) | Official supplementary links keyed by paper ID. Use the first numbered subsection to choose a file. Chapters 2–3 use understanding, 4 uses generation and 5–7 use interaction. |

Every resource record has a `source` and at least one of `code`, `data`, `project`, `model` or `demo`. An official resource that identifies its paper can itself be the source. A data link may describe an application process. Never mirror gated content. Record an author manuscript separately as `preprint` only when it matches the same work.

The numbered catalog tracks a specific manuscript edition. Suggestions for papers outside that bibliography can be submitted as issues. When incorporating a revised edition, update the citation numbers, edition date, section memberships and resource records together. The empty list of sections is reserved for background works discussed outside the numbered subsections. Their editorial cross-links go in `guide.json`.

## Build and test

Python 3.10 or newer is sufficient. There are no Python package dependencies. From the repository root, run

```sh
python3 scripts/build.py
python3 scripts/build.py --check
python3 scripts/test.py
```

The generator writes the three reading guides, the [section bibliography](BIBLIOGRAPHY.md), the BibTeX files in `data/by-section/`, `index.html`, the [flat catalog](data/catalog.tsv) and the navigation artwork. Edit the source files in `data/` or `scripts/`, then include the regenerated files in the same change. For bibliography corrections, edit `data/references.bib` and the matching record in `data/papers.json`. Every section export is rebuilt from those files.

The tests check local links, anchors, two-way links between studies and sections, the exact citation keys in each export, SVGs and the data inside the offline explorer. They perform no external requests.

For interface changes, open `index.html` directly. Check the section menu at a narrow width, a search by citation number and one saved paper. In **Study guide**, search for **SentiCap** and verify that both sources appear. Then search by the second paper’s number. Saving, copying and exporting should now use that paper alone. A static web server can serve the same file without a build step or API.

## Review checklist

- Check that a preprint and its published version represent one record.
- Verify the proposed link and confirm that the destination identifies the work.
- Keep summaries descriptive and comparisons faithful to the experiment.
- Distinguish an available dataset, a request form and an experimental design.
- Keep personal data, credentials, private drafts and third-party PDFs out of the repository.
