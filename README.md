# rahou-ai.com

One-page bilingual (FR / EN) website for **Rahou AI** — AI integration for enterprise systems.

Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies.

```
index.html      page content (French text)
styles.css      design (colors, layout, mobile)
script.js       FR / EN language switch (English text is here)
CNAME           tells GitHub Pages to serve the site on rahou-ai.com
assets/         logo, icon, favicons, photo
```

## Edit the content

- **French text**: edit it directly in `index.html`.
- **English text**: edit the matching key in `script.js` (for example `"hero.title"`).
- **Colors**: change the variables at the top of `styles.css` (`--ink`, `--accent`).
- **Contact email**: search for `rahou.chaymae01@gmail.com` in `index.html` (2 places) and replace it once your `contact@rahou-ai.com` mailbox exists.

To preview locally, just open `index.html` in your browser.

---

## Put it online with GitHub Pages (free)

### 1. Push the code to GitHub

Create a new **public** repository on GitHub (for example `rahou-ai-site`), then in this folder:

```bash
git init
git add .
git commit -m "First version of rahou-ai.com"
git branch -M main
git remote add origin https://github.com/rchaymae/rahou-ai-site.git
git push -u origin main
```

### 2. Turn on GitHub Pages

In the repository on GitHub:

1. **Settings → Pages**
2. **Source**: *Deploy from a branch*
3. **Branch**: `main`, folder `/ (root)` → **Save**
4. **Custom domain**: `rahou-ai.com` → **Save** (it is already set by the `CNAME` file)

### 3. Point rahou-ai.com to GitHub (Namecheap)

In Namecheap: **Domain List → rahou-ai.com → Manage → Advanced DNS**.
Delete the default parking records, then add:

| Type | Host | Value |
|---|---|---|
| A Record | `@` | `185.199.108.153` |
| A Record | `@` | `185.199.109.153` |
| A Record | `@` | `185.199.110.153` |
| A Record | `@` | `185.199.111.153` |
| CNAME Record | `www` | `rchaymae.github.io.` |

DNS changes can take from a few minutes up to 24–48 hours.

### 4. Turn on HTTPS

Back in **Settings → Pages**, once GitHub shows the DNS check as successful, tick **Enforce HTTPS**.
(The certificate can take up to an hour to appear after DNS is ready.)

### 5. Redirect rahou-ia.com to rahou-ai.com

In Namecheap: **Domain List → rahou-ia.com → Manage → Redirect Domain**, add:

- Source URL: `rahou-ia.com` → Destination: `https://rahou-ai.com` (Permanent 301)
- Source URL: `www.rahou-ia.com` → Destination: `https://rahou-ai.com` (Permanent 301)

Optional but recommended: in GitHub **Settings (your profile) → Pages → Add a domain**, verify `rahou-ai.com` so nobody else can claim it on GitHub Pages.

---

## Update the site later

Edit the files, then:

```bash
git add .
git commit -m "Describe your change"
git push
```

GitHub Pages republishes automatically within about a minute.
