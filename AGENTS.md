# Spinning Up Research

This Sphinx site follows the structure and house style of [Spinning Up in Deep Learning](https://github.com/Moe-Zbeeb/spinningup-dl). Each research chapter has a file in `docs/intro/`. The `Chapters` block in `docs/index.md` sets their order.

## Turning Notes Into a Section

1. Match the notes to a page and heading. If the intended placement is unclear, ask before changing the outline.
2. Read `templates/section.md` and `docs/etc/style-guide.md`. For an unwritten chapter, replace the placeholder below the contents directive with the first section. For an existing outline, replace only the relevant `*Coming soon.*` line. Keep other topics intact.
3. Preserve the definitions, equations, examples and claims in the notes. Turn fragments into full sentences and remove repetition. Flag conflicting statements or likely errors and explain any correction.
4. Introduce the topic and define unfamiliar symbols. Keep any additions beyond the notes explicit in your reply. Do not invent examples, research results, references or prerequisites.
5. Follow `templates/part.md` for the whole chapter. With the first written topic, add a short opening drawn from the headings. Keep the top “Coming soon” box while any listed topics are unfinished. When the last one is complete, remove the box and end with `## Recap`.

## House Style

- Write as “we” speaking to “you”. Open with what the idea is and why the reader needs it. Give each paragraph one idea and bold a new term where you define it.
- Use short Title Case headings. Use `##` for topics and `###` for their subsections. Never skip levels or go deeper than `####`.
- Introduce each equation in a sentence and explain its symbols. Check existing pages for consistent notation. Number only equations referenced in the text.
- Use “You Should Know” sparingly for conventions and pitfalls. Use a margin note for an optional derivation when requested or marked optional in the notes.
- Cite papers at the claims they support. Distinguish reported results from measurements you ran. Keep the experimental conditions and units with the numbers.
- Keep code examples short and runnable. Do not add comments to code. Test them separately because Sphinx does not execute them. Report any unverified examples.

## Checking Changes

See `.claude/skills/add-content/SKILL.md` for navigation, MyST syntax and previews. Run `make check` and inspect the rendered pages, including equations, figures and sidebar links. Fix the source of any warning. Keep the shared theme and checker intact when writing content.
