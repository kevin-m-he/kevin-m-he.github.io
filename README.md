# kevin-m-he.github.io

Personal site for Kevin Matthew He — projects, writing, and resume.

Static HTML/CSS/JS with no build step and no dependencies. GitHub Pages serves
the repository root directly.

| Path | Contents |
| --- | --- |
| `index.html` | All four tabbed panels: About, Work, Writing, Resume |
| `styles.css` | Single stylesheet |
| `scripts.js` | Tab switching, disclosure toggles, email de-obfuscation |
| `docs/` | Downloadable PDFs and DOCX files linked from the site |

## Local preview

```
python -m http.server 8231
```

Then open <http://localhost:8231>.

## Editing

Each entry under Work and Writing is a `<p>` with an optional collapsible
`<div class="abstract">`. To add one, copy an existing block and give the button's
`aria-controls` and the div's `id` a new matching value.

Documents in `docs/` are served as-is. `.gitattributes` marks PDF and DOCX as
binary so line-ending normalization cannot corrupt them.
