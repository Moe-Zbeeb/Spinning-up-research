# Spinning Up Research

[Spinning Up Research](https://zbib.net/Spinning-up-research/) is a guide to getting started in large language model and reinforcement learning research. It follows the structure of [Spinning Up in Deep Learning](https://zbib.net/spinningup-dl/).

The [14-chapter outline](https://zbib.net/Spinning-up-research/#chapters) runs from the history of deep learning to open problems in RL and language models. Each chapter has its own Markdown file in [docs/intro/](docs/intro/). The experiment and model pages are placeholders.

## Preview the site

Use Python 3.12 or newer.

```bash
make setup
make serve
```

Open [localhost:8000](http://localhost:8000) for a live preview. Run `make check` to check the templates and build the site with warnings treated as errors. The HTML goes in `docs/_build/html/`. After a build, `make shot PAGE=intro/llm` saves a screenshot in `docs/_build/shots/` using Chrome, Chromium or Edge.

## Add a section

1. Find your chapter in the `Chapters` block of [docs/index.md](docs/index.md). For a new chapter, replace the placeholder below the table of contents with the first section. Follow the [section template](templates/section.md).
2. Use the [style guide](docs/etc/style-guide.md) for math, figures, citations and code. The [part template](templates/part.md) shows how to finish a chapter.
3. For a new page, add its path to [the landing page](docs/index.md). Its table of contents sets the order of the previous and next links.
4. Run `make check` and review the page in the browser.

## Site layout

| Folder | Contents |
| --- | --- |
| `docs/user/` | Introduction and experiment instructions |
| `docs/background/` | Shared mathematical background |
| `docs/intro/` | LLM and RL research chapters |
| `docs/resources/` | Research advice and key papers |
| `docs/models/` | Model references |
| `docs/etc/` | About, acknowledgements and the style guide |
| `templates/` | Chapter, section, model and placeholder templates |
| `tools/` | Content checks, screenshots and optional Matplotlib figure styling |

## Publishing

A push to `main` runs the [Pages workflow](.github/workflows/deploy.yml). It checks the content and builds the site with Sphinx before publishing to GitHub Pages.

The site adapts the [Deep Learning project](https://github.com/Moe-Zbeeb/spinningup-dl) and uses styling derived from [OpenAI Spinning Up](https://github.com/openai/spinningup) under its [MIT license](docs/_static/css/LICENSE-OpenAI.txt).
