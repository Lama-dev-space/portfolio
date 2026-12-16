# Lama Alamri — Portfolio

Personal portfolio and CV, in English and Arabic. Built with Next.js, React and Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The site sends you to `/en` or `/ar` based on your browser language.

## Editing content

All the text lives in `src/content/`. 

| File | What it holds |
| --- | --- |
| `src/content/profile.ts` | Name, title, tagline, about text, email, social links |
| `src/content/cv.ts` | Experience, education, certificates, skills |
| `src/content/projects.ts` | Projects and project categories |
| `src/i18n/dictionary.ts` | Interface text (buttons, headings) in both languages |
| `public/cv/Lama_Alamri_CV.pdf` | The PDF behind the "Download CV" buttons |

### Add a project

1. Open `src/content/projects.ts`.
2. Copy an existing project object and give it a new `slug`.
3. Set its `category` (`ml`, `data`, `web`, or a new one you add to `categories`).
4. Fill in the `en` and `ar` text, `stack`, and optional `links` (GitHub, demo, paper).

The project card, filter tab (in the Projects section of the home page) and the detail page (`/en/projects/<slug>`) are created for you.
A category with no projects shows a "Coming soon" card.

### Change the colors

Edit the variables at the top of `src/app/globals.css`. There are four combinations:
dark/light (the sun/moon button) × blue/pink (the color button). Dark + blue is the
default, and each visitor's choice is saved in their browser.

### The sound game

The "find the odd one out" bars on the home page are in `src/components/SoundGame.tsx`.

## Deploying

Push this repository to GitHub, then import it at https://vercel.com/new.
Every push to `main` redeploys the site automatically.
