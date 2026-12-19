# Put StudyCompass on GitHub and take it live

This guide takes you from the zip file to a live site with a professional GitHub page. It takes about 20 minutes. You don’t need to know how to code, but you do need a GitHub account.

**Contents**

1. [Create the GitHub repository](#1-create-the-github-repository)
2. [Fill in your repository name](#2-fill-in-your-repository-name)
3. [Upload the code](#3-upload-the-code)
4. [Take it live](#4-take-it-live) on GitHub Pages, Vercel, Netlify or Cloudflare Pages
5. [Add your own domain](#5-add-your-own-domain)
6. [Make the GitHub page look professional](#6-make-the-github-page-look-professional)
7. [Check everything works](#7-check-everything-works)
8. [Update the site later](#8-update-the-site-later)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. Create the GitHub repository

1. Sign in at [github.com](https://github.com) and open [github.com/new](https://github.com/new).
2. **Repository name:** `studycompass` (or any name you like).
3. **Description:** `AI study companion: finds the exact lecture minute and book page, teaches it with live visuals, checks you got it, and remembers what works for you.`
4. **Public or private?**
   - **Public** lets investors open the repository from a link, and GitHub Pages hosting is free.
   - **Private** keeps the code hidden. You can still host the site for free on Vercel, Netlify or Cloudflare Pages. GitHub Pages for private repositories needs a paid GitHub plan.
5. Leave **Add a README**, **.gitignore** and **license** unticked. The repository already has them.
6. Press **Create repository**.

## 2. Fill in your repository name

The README has badges, deploy buttons and live-demo links that need your GitHub username and repository name. One command fills them all in. You need [Node.js](https://nodejs.org) 20 or later (download the LTS version).

Unzip the download, open a terminal in the `studycompass` folder, and run:

```bash
node scripts/configure.mjs YOUR-GITHUB-USERNAME/studycompass
```

This sets the live address to `https://YOUR-GITHUB-USERNAME.github.io/studycompass/`, the GitHub Pages address. If you’ll use another address, add it at the end:

```bash
node scripts/configure.mjs YOUR-GITHUB-USERNAME/studycompass https://studycompass.vercel.app
```

You can run it again any time the address changes, for example when you add your own domain.

## 3. Upload the code

### Option A: command line (recommended)

You need [Git](https://git-scm.com/downloads). In the same terminal:

```bash
git init -b main
git add .
git commit -m "StudyCompass: live front end, investor docs and deploy setup"
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/studycompass.git
git push -u origin main
```

If Git asks you to sign in, use your GitHub username and a [personal access token](https://github.com/settings/tokens) as the password, or install the [GitHub CLI](https://cli.github.com) and run `gh auth login` first.

### Option B: GitHub Desktop

1. Install [GitHub Desktop](https://desktop.github.com) and sign in.
2. **File → Add local repository**, choose the `studycompass` folder, and accept **create a repository** when it offers.
3. Write a summary such as “First version”, press **Commit to main**, then **Publish repository**. Untick **Keep this code private** if you want it public.

> [!IMPORTANT]
> Don’t upload by dragging files into the GitHub website. It can skip the hidden `.github` folder, which holds the automatic checks and the GitHub Pages deploy.

## 4. Take it live

Pick one host. All four are free for a site like this, and all four redeploy automatically every time you push to `main`.

| Host | Best for | Your address |
| --- | --- | --- |
| [GitHub Pages](#github-pages) | Public repository, simplest setup | `https://USERNAME.github.io/studycompass/` |
| [Vercel](#vercel) | Private repositories, preview links for every change, short links like `/login` | `https://studycompass.vercel.app` or similar |
| [Netlify](#netlify) | Same as Vercel | `https://studycompass.netlify.app` or similar |
| [Cloudflare Pages](#cloudflare-pages) | Fastest worldwide, generous free tier | `https://studycompass.pages.dev` or similar |

### GitHub Pages

1. In your repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab, choose **Deploy to GitHub Pages** on the left, press **Run workflow**, then **Run workflow** again.
4. When it turns green (about a minute), your site is live at `https://YOUR-GITHUB-USERNAME.github.io/studycompass/`. The link also appears on the workflow run and under **Settings → Pages**.

From now on, every push to `main` redeploys the site.

### Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. **Add New… → Project**, then **Import** your `studycompass` repository. If it isn’t listed, press **Adjust GitHub App Permissions** and allow it.
3. Leave every setting as it is. `vercel.json` already sets the build command (`node scripts/build-site.mjs`) and the output folder (`dist`).
4. Press **Deploy**. Your address appears when it finishes.
5. If it differs from what you gave `configure.mjs`, run `node scripts/configure.mjs YOUR-GITHUB-USERNAME/studycompass https://YOUR-ADDRESS`, then commit and push.

The share previews pick up your Vercel address automatically, including your own domain once you add it.

### Netlify

1. Sign in at [app.netlify.com](https://app.netlify.com) with GitHub.
2. **Add new site → Import an existing project → GitHub**, and choose your repository.
3. Leave the settings as they are. `netlify.toml` sets the build command and the `dist` folder.
4. Press **Deploy**. To pick a nicer address, open **Site configuration → Change site name**.

### Cloudflare Pages

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com) and open **Workers & Pages → Create → Pages → Connect to Git**.
2. Choose your repository and enter:
   - **Framework preset:** None
   - **Build command:** `node scripts/build-site.mjs`
   - **Build output directory:** `dist`
   - **Environment variable:** `SITE_URL` = `https://studycompass.pages.dev` (use the address Cloudflare gives you)
3. Press **Save and Deploy**.

### Short links

On Vercel, Netlify and Cloudflare Pages these short links work too:

| Short link | Opens |
| --- | --- |
| `/login` | Login portal |
| `/app` | The app (asks you to log in first) |
| `/demo` | Interactive product demo |
| `/cover` | The cover |

GitHub Pages doesn’t support them, so use the full page names there, such as `/StudyCompass-prototype.html`.

## 5. Add your own domain

Buy a domain from any registrar, such as Cloudflare, Namecheap or Porkbun. Then:

| Host | Steps |
| --- | --- |
| **Vercel** | Project → **Settings → Domains → Add**, type your domain, and add the DNS records Vercel shows at your registrar. |
| **Netlify** | **Domain management → Add a domain**, and follow the DNS steps. |
| **Cloudflare Pages** | Project → **Custom domains → Set up a custom domain**. Update the `SITE_URL` variable to your domain and redeploy. |
| **GitHub Pages** | **Settings → Pages → Custom domain**, enter it, and add the DNS records from [GitHub’s guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Tick **Enforce HTTPS** once it’s available. Then add a repository variable so share previews use the new address: **Settings → Secrets and variables → Actions → Variables → New repository variable**, name `SITE_URL`, value `https://yourdomain.com`. |

Afterwards, run `node scripts/configure.mjs YOUR-GITHUB-USERNAME/studycompass https://yourdomain.com`, then commit and push so the README links point to your domain.

HTTPS certificates are issued automatically on all four hosts.

## 6. Make the GitHub page look professional

These take five minutes and make a big difference when an investor opens the link.

1. **About box.** On the repository’s main page, press the ⚙️ next to **About**:
   - **Description:** `AI study companion: finds the exact lecture minute and book page, teaches it with live visuals, checks you got it, and remembers what works for you.`
   - **Website:** your live address. Tick **Use your GitHub Pages website** if you use Pages.
   - **Topics:** `edtech` `education` `ai` `ai-tutor` `learning` `study-app` `students` `personalized-learning` `spaced-repetition` `data-structures` `algorithms` `llm` `threejs` `webgl` `startup`
   - Untick **Packages** and **Deployments** if you don’t want them in the sidebar.
2. **Social preview image.** **Settings → General → Social preview → Edit → Upload an image**, and choose [`docs/images/social-preview.jpg`](images/social-preview.jpg). This is the picture people see when the repository link is shared.
3. **Pin it.** On your GitHub profile, press **Customize your pins** and tick `studycompass`.
4. **First release.** **Releases → Create a new release**, tag `v0.1.0`, title `StudyCompass 0.1: live front end`, and paste the 0.1.0 section of [CHANGELOG.md](../CHANGELOG.md).
5. **Protect `main`.** **Settings → Rules → Rulesets → New branch ruleset**, target the default branch, tick **Require a pull request before merging** and **Require status checks to pass**, and add the **Build and check the site** check. This stops broken changes from reaching the live site.
6. **Private security reports.** **Settings → Advanced Security** (called **Code security** on some accounts) → **Private vulnerability reporting → Enable**. [SECURITY.md](../SECURITY.md) points people there.
7. **Add the team and a contact.** Fill in the **Team** section at the end of the README, and add a direct email in the README and [PITCH.md](PITCH.md) where the comments say so.

## 7. Check everything works

Open your live address in a private window and go through this list:

- [ ] The cover loads, shows **Enter with sound** and **Enter muted**, and scrolls through five chapters.
- [ ] **Get started** flies into the login portal, and **Back to cover** flies back.
- [ ] **Fill in** then **Log in** opens Home.
- [ ] Every sidebar page opens: Home, Topic navigator, Learning studio, Code playground, Challenges, and Settings, Help and Profile.
- [ ] The light and dark switch in the top bar works.
- [ ] **Log out** in the profile menu returns to the login portal.
- [ ] **Open the prototype** on the cover opens the product demo, and **Watch the 1-minute demo** plays.
- [ ] A made-up address, such as `/nothing-here`, shows the StudyCompass 404 page.
- [ ] On a phone, the cover, login and app all fit the screen.
- [ ] Sharing the link shows the preview image. Test it with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) or [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).
- [ ] The **Actions** tab shows green checks.

## 8. Update the site later

| To change | Edit | Then |
| --- | --- | --- |
| Cover chapter titles and lines | The `CONTENT` block at the top of `src/cover/main.js` | `npm install`, then `npm run build:cover` |
| Login text | The `AUTH` block in `src/cover/main.js`, or `src/cover/login.html` | `npm run build:cover` |
| Cover layout or styles | `src/cover/template.html` | `npm run build:cover` |
| The app | `public/StudyCompass-app.html` directly | Nothing to build |
| The product demo | `public/StudyCompass-prototype.html` directly | Nothing to build |

Check locally with `npm run dev` (http://localhost:8080), run `npm run check`, then commit and push. The host redeploys in about a minute.

> [!NOTE]
> Always commit the rebuilt `public/` pages after editing `src/cover/`. The automatic check fails if the built pages and the source don’t match, so the live site never drifts from the source.

## 9. Troubleshooting

| Problem | Fix |
| --- | --- |
| GitHub Pages shows 404 | Check **Settings → Pages → Source** is **GitHub Actions**, then rerun **Deploy to GitHub Pages** from the Actions tab. The first deploy can take a few minutes. |
| The deploy workflow shows “skipped” | Pages wasn’t turned on when you pushed. Turn it on (section 4), then press **Run workflow**. |
| CI fails with “public/ is out of date” | You edited `src/cover/` without rebuilding. Run `npm install && npm run build:cover`, commit the changed `public/` files, and push. |
| The cover is black or very slow | It uses 3D graphics. Turn on hardware acceleration in the browser settings and update the graphics driver. It runs best in Chrome, Edge, Safari and Firefox on a laptop or recent phone. |
| Fonts look plain | The fonts load from Google Fonts. Some school and office networks block it; the site still works with system fonts. |
| Log in sends you straight back to the login page | The browser is blocking site storage. Allow cookies and site data for the site, or leave strict private mode. |
| Share previews show the old image | Social sites cache previews. Re-scrape the link in the LinkedIn Post Inspector or Facebook Sharing Debugger. |
| Deploy buttons in the README open a blank form | They need a public repository and `configure.mjs` run with your repository name (section 2). |
