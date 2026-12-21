# Ahmed Amine Salah — Portfolio

Personal portfolio of **Ahmed Amine Salah**, Data Science & AI engineering student at Tek-up University, looking for a 6-month PFE internship.

## Features

- Sections: About, Experience, Education, Skills, Certifications & Languages, Projects, Contact
- **English / French** switch (button in the top bar)
- **Light / dark** mode (button in the top bar), both choices are remembered
- Responsive design for desktop, tablet and mobile
- Project cards with screenshot carousels and clickable certificate previews
- Contact form (Formspree) and downloadable CV

## Projects shown

- **fine-tuning-framework** — modular PEFT (LoRA/QLoRA) fine-tuning framework built during the LLM Engineer internship at Ooredoo Tunisia
- **E-commerce AI Assistant** — LLM, RAG & Text-to-SQL (LangChain, LangGraph, MCP, FastAPI, Streamlit)
- **Thesis Management System** — PHP / MySQL
- **Familia Offer Management System** — SpringBoot / Angular / MySQL
- **Dbara** — Tunisian cuisine platform (Django, PostgreSQL, Gemini AI)

## Tech

Plain HTML, CSS and JavaScript, with Bootstrap 5 (carousel), AOS (scroll animations), Typed.js and Font Awesome loaded from CDNs.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page content and scripts |
| `Style.css` | Styles, light/dark themes, responsive rules |
| `i18n.js` | English/French translations and theme switching |
| `*.png`, `*.jpg` | Project screenshots, certificates and profile photo |
| `CV_ahmedaminesalah.pdf` | CV available for download |

## Run locally

No build step is needed. From the project folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Editing the text

English is the source text in `index.html`. French translations live in the `FR` dictionary in `i18n.js`: when you change an English sentence, update its matching entry there.

## Contact

- Email: ahmedaminsaleh9@gmail.com
- GitHub: [AhmedSalah-20](https://github.com/AhmedSalah-20)
