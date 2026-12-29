# Odysseas Boufalis

Open `index.html` in a browser to preview the site. The page uses plain HTML, CSS and JavaScript. No build step is required.

## GitHub Pages

1. Review the bio, contact links and CV before making them public.
2. On GitHub, open the public repository `odysseasboufalis/odysseasboufalis.github.io`.
3. Extract the ZIP. On the GitHub upload page, click **choose your files**. Open the extracted folder, select all 10 files together and upload them to the top level of the repository. Commit the files to `main`.
4. In Settings → Pages, choose **Deploy from a branch**. Select **main** and **/(root)**, then save.
5. Once GitHub Pages finishes deploying, visit <https://odysseasboufalis.github.io/>.

See the [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart) for details.

## Updates

- For a headshot, add a square photo as `portrait.jpg`. In `index.html`, find the image with `class="portrait"`, change its `src` to `portrait.jpg` and its `alt` to `Odysseas Boufalis`. Keep `lorenz.svg` for the browser tab icon.
- To update the CV, replace `Odysseas-Boufalis-CV.pdf` with the new PDF using the same filename.
- To add a paper, duplicate one `<article>` block under Selected publications in `index.html`. Give it a unique ID and update its title, authors, venue, links and BibTeX.
- Edit `style.css` to adjust the layout and colours. The locally hosted Roboto fonts include their licence in `OFL.txt`.

The layout takes inspiration from [Grigory Bartosh’s homepage](https://grigorybartosh.github.io/).
