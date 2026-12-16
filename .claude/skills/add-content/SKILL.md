---
name: add-content
description: Use when writing or editing Spinning Up Research pages, outlines, figures, math or navigation in Sphinx and MyST Markdown.
---

# Adding Content to Spinning Up Research

Read `AGENTS.md` for the notes workflow. Use `docs/etc/style-guide.md` for rendered examples and `templates/` for page shapes.

## Pages and Navigation

The landing page and sidebar share the `{toctree}` blocks in `docs/index.md`. The six content folders are `user/`, `background/`, `intro/`, `resources/`, `models/` and `etc/` under `docs/`.

- Create a page with a lowercase filename such as `section_name.md`. Put its path without the extension in the appropriate tree. Keep `:maxdepth: 2`.
- Use the page's single `#` title for its sidebar label. The order of entries determines the navigation order. The active page shows its section headings. Choose a chapter icon in `docs/_templates/cover.html` or use the default book icon.
- When moving or renaming a page, fix the tree entry and incoming links. Inside a page, use relative links with the extension, such as `[LLM Architecture Standards](../intro/llm.md)`. Check anchors after changing headings.
- For an unwritten page outside `intro/`, copy `templates/placeholder.md`. Replace the entire admonition when writing the page. For a model reference, use `templates/model.md`.
- For chapters in `docs/intro/`, follow `templates/part.md`. Keep the table of contents immediately under the title on every chapter and any page with two or more topics. Unwritten chapters use `:local:` to hide the empty table. Remove that option when adding the first section.

````markdown
```{contents} Table of Contents
:depth: 2
```
````

## MyST Elements

- Use `$...$` inline and `$$...$$` for displays. Use `aligned` for multiple lines and `cases` for piecewise functions. Shared macros in `docs/conf.py` include `\R`, `\E`, `\L`, `\argmax` and `\argmin`.
- To reference an equation in `llm.md`, end the display with `$$ (eq-llm-name)` and cite it with `` {eq}`eq-llm-name` ``. Use the filename stem with underscores replaced by hyphens for the page prefix.
- Use a fenced `{admonition} You Should Know` for a callout. Put a `{sidebar} (Optional) Title` directly beneath the relevant heading. Check its width above and below 1420 pixels.
- Label every code fence with its language. Use `text` for pseudocode.
- Put figures in `docs/_static/img/<page-name>/` and reference them with a relative `{figure}` directive. Include `:alt:` and a caption describing the takeaway. The logo, favicon and cover artwork are static SVGs in `docs/_static/img/`.
- Keep styling in `docs/_static/css/modify.css`. Avoid raw HTML, Markdown image syntax, inline styling and custom classes.
- Cite a paper with `[^key]` at the claim and a `[^key]:` definition at the end of the file. Use a linked bulleted list for a reading list.

## Preview and Check

Run `make setup` once and `make serve` for a live preview at `http://localhost:8000`. Run `make check` to lint the pages and templates and build with warnings as errors. Inspect the result in a browser so MathJax has rendered the equations.

For a screenshot, run `make shot PAGE=intro/llm` or `make shot PAGE=intro/rl` after building. Add `HEIGHT=6000` for a longer page. Screenshots go in `docs/_build/shots/`.
