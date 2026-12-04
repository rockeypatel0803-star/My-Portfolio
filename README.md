# Rockey Patel — Personal Portfolio

Personal developer portfolio for **Rockey Patel** (`rockeypatel.com.np`), an aspiring software engineer and Electronics Engineering student.

## Updating Portfolio Content via GitHub

All portfolio content is managed in JSON files inside `src/data/`:

- `src/data/profile.json` — Name, title, typing roles, bio, career objective, portrait path, resume path, and social links (`linkedin`, `email`).
- `src/data/education.json` — Academic institutions, degree, year, and GPA.
- `src/data/skills.json` — Categorized technical skills and icons.
- `src/data/projects.json` — Featured projects (e.g., **Maatri-Shishu**). Additional public repositories are fetched automatically from the GitHub REST API.
- `src/data/achievements.json` — Hackathon placements and awards (e.g., **NEXUS 1.0 – BLOODLINK**).
- `src/data/certifications.json` — Add entries to display the Certifications section (hidden automatically when empty).

Replace `public/assets/resume.pdf` with your updated PDF resume at any time without modifying application code.

## Development

```bash
npm install
npm run dev
npm run build
```
