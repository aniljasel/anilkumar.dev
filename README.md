# anilkumar.dev

Portfolio of Anil Kumar, Automation Specialist. Live at https://anilkumar-dev.vercel.app

## Stack

- React 19 + Vite 7 + React Router, Tailwind CSS v4, Motion, Geist fonts, Phosphor icons, simple-icons
- `api/chat.js`: Vercel function for the "Ask AI about me" chat (OpenAI GPT-6 Luna, via the `openai` SDK)
- `api/contact-finder.js`: Vercel function behind the live Contact Details Finder (the extension's own engine in
  `api/_lib/contact-engine`, with SSRF-safe fetching in `api/_lib/contact-finder-server.js`)

## Pages

Home, About, Projects (with a page per project), Live tools, Experience, Skills, Certificates, Contact.

## Content

- `src/data/projects.js`: every project (Vefogix Studio, Vex AI, Vefogix Studio Web and its tools, extensions, earlier apps)
- `src/data/profile.js`: experience, skills, education, certificates, contact

The pages, the AI chat and the chat's offline answers all read these files, so edit them there.

## Run locally

```bash
npm install
npm run dev
```

`npm run dev` also serves the `api/*.js` functions.

## Environment variables (Vercel > Project Settings > Environment Variables)

| Name | Needed for | Notes |
| --- | --- | --- |
| `OPENAI_API_KEY` | AI chat | Without it the chat answers from the built-in facts in `src/lib/answers.js`. |
| `OPENAI_MODEL` | AI chat (optional) | Defaults to `gpt-6-luna`. |

For local testing, put them in `.env` (never commit it).

## Deploy

Push to `main`. Vercel builds with `npm run build` and serves `dist/` plus the `api/` functions.
