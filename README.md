# Alex Trubey’s website

## Edit the words

Open the files below in a text editor. Markdown files have ordinary paragraphs. When a file starts with two lines of three dashes, the lines between them hold titles, links, and settings. Keep those dashes and the field names.

| To change | Edit |
| --- | --- |
| Homepage introduction or the three cover features | [Cover copy](src/copy/cover.md). The research sentence goes below the second set of dashes. The paper, project, and essay fields take filenames without the .md ending. |
| About bio | [About copy](src/copy/about.md). A blank line starts a new paragraph. |
| Project description | [The Fabric of the NHL](src/content/projects/fabric-of-the-nhl.md). Edit the paragraph below the second set of dashes. |
| Paper title, abstract, draft link, or order | The paper’s file in [papers](src/content/papers/). The smallest order number comes first. |
| Featured essays on Writing | The files in [essays](src/content/essays/). Each has a Substack URL, subtitle, excerpt, and rank. The cover uses the chosen essay’s subtitle. |
| Email, LinkedIn, X, or Instagram | [Contact links](src/data/contact.ts), shared by About and the footer. |
| Portrait or academic CV | Replace [the portrait](public/images/alex-trubey.webp) or [the CV](public/cv/alex-trubey-cv.pdf) using the same filename. The current academic CV is the September 2026 version. |

**When a draft is ready.** Copy the PDF into [public/papers](public/papers/). In its paper file, add the following field (or add the pdf line under the existing links field), then remove the draft-on-request note. A paper with an abstract appears in the main list. A paper with an empty body appears under Work in progress.

```yaml
links:
  pdf: "/papers/your-paper.pdf"
```

**When a Substack post goes live.** A fresh build reads the feed for Writing and omits duplicates of the featured essays. To feature a new post, copy an existing essay file and edit its fields. To feature it on the homepage too, set the essay filename in the cover copy. When the feed is unavailable, the build uses the [saved post list](src/data/substack-fallback.json).

## Preview and publish

From this repository, run `npm run dev` and open the local URL it prints. Save an edit to see it in the preview. Run `npm run build` to generate the production site in `dist/`.

GitHub Pages serves the manually published `gh-pages` branch. Publish the contents of `dist/`, including the `CNAME` file for alextrubey.com, and keep `.nojekyll` at the branch root. DreamHost manages the DNS records. The NHL map has its own repository and shares the domain at `/fabric-of-the-nhl/`.

The site uses [Archivo](public/fonts/Archivo-OFL.txt), served locally. Colors, type sizes, and spacing live in [tokens.css](src/styles/tokens.css).
