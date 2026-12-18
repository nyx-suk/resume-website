# Sukrutha Srigadde — Personal Resume & Bio-data Website

Individual multi-page resume and academic bio-data website built for Programming Assignment 1 (PA1).

## Pages
- `index.html` — Profile landing page and highlights
- `resume.html` — Multi-page, print-friendly resume (education, leadership, projects, skills, certifications, achievements)
- `biodata.html` — Public academic bio-data

## Tech Stack
- Semantic HTML5
- Custom responsive CSS3 (`css/style.css`) with print page breaks and `prefers-reduced-motion` support
- Vanilla JavaScript (`js/script.js`) for mobile navigation toggle and print trigger
- jQuery (`js/animations.js`) for project detail `slideToggle` and staggered section reveals

## Local Preview
Open `index.html` directly in any browser, or run a local static server:

```bash
python3 -m http.server 8000
```

## Hosting (GitHub Pages — Free)
1. Push the repository to GitHub (`main` branch).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Update the live URL below once published:

- **Live URL**: `https://nyx-suk.github.io/resume-website/`
