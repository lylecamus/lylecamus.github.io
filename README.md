# lylecamus.github.io

Personal GitHub Pages site for Lyle Camus, hosted at <https://lylecamus.github.io>.

## Projects

### IS201 Final Project

Final project for IS201, a five-page site with a simulator, an explanation of how the model works, and a page with references, AI use disclosure and team contributions.

- Live site: <https://lylecamus.github.io/is201-final-project/>
- Source: [`is201-final-project/`](./is201-final-project)

Pages:

| Page | Path |
| --- | --- |
| Home | [`index.html`](https://lylecamus.github.io/is201-final-project/index.html) |
| Simulator | [`simulator.html`](https://lylecamus.github.io/is201-final-project/simulator.html) |
| How it works | [`how-it-works.html`](https://lylecamus.github.io/is201-final-project/how-it-works.html) |
| Best options | [`scores.html`](https://lylecamus.github.io/is201-final-project/scores.html) |
| References, AI use and team contributions | [`references.html`](https://lylecamus.github.io/is201-final-project/references.html) |

`ai-use.html` and `team.html` only redirect to sections of `references.html`.

## Repository layout

```
.
├── README.md
└── is201-final-project/   # static HTML, CSS, JS and images
```

## Run locally

No build step is needed. From the repository root:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/is201-final-project/>.
