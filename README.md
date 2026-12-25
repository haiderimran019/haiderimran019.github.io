# Haider Imran, portfolio

Static portfolio site for data engineering and data analyst roles: projects, skills, experience and a downloadable CV.
Live at https://haiderimran-portfolio.vercel.app

- `index.html`, `styles.css`, `script.js`: the whole site, with no build step or dependencies.
- `data.js`: daily mean PM2.5 for Islamabad (2,037 days), from [islamabad-pm25-analysis](https://github.com/haiderimran019/islamabad-pm25-analysis). Data: US Embassy monitor via OpenAQ.
- `Haider_Imran_Data_Analyst_CV.pdf`: replace this file, keeping the name, to update the CV.

Run locally with `python3 -m http.server`, then open http://localhost:8000.

Pushing to `main` publishes the site. `vercel.json` and `_headers` set the security headers.
Figtree and Gelasio are self-hosted under the SIL Open Font License; licences are in `assets/`.
