# Ramiru Thissera — Portfolio

A static, self-contained portfolio site (HTML/CSS/vanilla JS) with a Liquid
Glass-inspired interface, built for GitHub Pages.

## File structure

```
index.html          Page structure
style.css            All styling, colours, glass effects, animations
script.js            Content (edit this!) + interactivity
images/
  logo.png           Your logo — top-left of the navigation
  profile.jpg         Your portrait — shown in the hero
  projects/
    project-01.jpg … Add one image per project
  journal/
    post-01.jpg …    Optional images for journal posts
```

## Adding your own images

Just drop files into the folders above using the exact names referenced
in `script.js` (or update the filenames in `script.js` to match your
files). Until you add real images, the site shows a soft placeholder
label instead of a broken image — nothing looks broken.

## Editing content — no coding experience needed

Open `script.js` in any text editor. Everything you need is in the top
section, clearly marked:

- **`SITE`** — your name, bio, email, and social links.
- **`projects`** — copy one project object, change the text, point
  `image` at your new file in `images/projects/`.
- **`journalPosts`** — copy one post object, change the date/time/text.
  New posts should be added to the **top** of the list so they appear
  first.

You do not need to touch `index.html` or `style.css` to update your
content.

## Publishing on GitHub Pages

1. Create a new GitHub repository and push these files to it.
2. In the repo, go to **Settings → Pages**.
3. Under "Build and deployment", choose **Deploy from a branch**, pick
   your main branch and the root folder.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

All paths in this project are relative (e.g. `images/profile.jpg`, not
`/images/profile.jpg`), so the site works correctly whether it's hosted
at the root of a domain or in a GitHub Pages subfolder.

## A note on uploading content from the live site

This is a static website — there is no server, so there's no way to
upload a new project or journal photo directly from the live page.
New content is added by editing `script.js` and adding images to the
`images/` folders, then pushing the changes to GitHub (Pages updates
automatically after a push).

If you'd like to be able to post from a phone or add content without
touching code, that requires adding a small backend or a headless CMS
later. This project is structured plainly enough (all content in one
place in `script.js`) that this can be added on top without a redesign
— it's just not part of this first version.
