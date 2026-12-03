# Tee Yi Xuan — Portfolio & Resume

Personal portfolio website and standalone credential verification pages for **Tee Yi Xuan** (Computer Science (AI) undergraduate at Asia Pacific University). Built with zero-build static HTML, CSS, and vanilla JavaScript, ready for deployment on **Render Static Sites**.

## Pages

- `/` — Overview, featured highlights, technical skills & contact
- `/projects/` — Software engineering portfolio (filterable) & media channels
- `/education/` — APU BSc Computer Science (Hons) (AI), CGPA 3.9/4.0 & results overview
- `/experience/` — Huawei Technologies Brand Consultant experience & gallery
- `/finance/` — Independent US Equities & Forex trading track record
- `/certifications/pcil/` — Dedicated PCIL Insurance Certificate verification page (for LinkedIn)
- `/certifications/huawei-top10/` — Huawei MateBook X Pro Top 10 achievement page

## Local Preview

```bash
python -m http.server 8080
```

Open `http://localhost:8080/` in your browser.

## Deploy on Render

1. Create a new **Static Site** on [Render](https://dashboard.render.com/) and connect this repository.
2. Leave **Build Command** blank and set **Publish Directory** to `.` (or deploy via `render.yaml`).
