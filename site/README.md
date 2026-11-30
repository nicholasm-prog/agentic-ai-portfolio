# Portfolio website

Built with [Astro](https://astro.build) and Tailwind CSS.

## Run it on your computer
Needs Node.js 22 or newer.

```bash
cd site
npm install
npm run dev
```
Open http://localhost:4321.

## Where things live
| What | File |
|---|---|
| Your name, intro, links | `src/site.config.ts` |
| Project pages (text) | `../projects/<project>/case-study.mdx`, shared with the README drafts |
| Home page | `src/pages/index.astro` |
| Project page layout | `src/pages/projects/[slug].astro` |
| Colours and fonts | `src/styles/global.css` |

## Adding to a project page
- **Cover image:** put it in `public/media/<project>/` and add `cover: "/media/<project>/cover.svg"` (or .png/.jpg) at the top. Without one, the card shows a coloured gradient.
- **Diagram:** edit `flow:` at the top of the project's `case-study.mdx` (Mermaid syntax).
- **Video:** put the file in `public/media/<project>/` and add `video: "/media/<project>/walkthrough.mp4"` at the top.
- **Live link / code link:** set `demo:` and `repo:` at the top.
- **Unfinished text:** anything starting with `TODO` is hidden on the site, so you can leave notes in the drafts.

## Adding a project
Create `../projects/<new-project>/case-study.mdx` from `../templates/CASE_STUDY.mdx`. It appears on the site automatically.
