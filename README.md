# Chongyu Qu's academic website

Public site: https://chongyu1117.github.io/website/

A static, responsive academic page with selected first-author publications,
original paper figures, current news, and an internship resume.

## Preview locally

```sh
python3 -m http.server 8765
```

Open http://localhost:8765/ in a browser. No package installation or build is needed.

## Maintain

- `index.html`: biography, news, publications, dates, and fallback star counts.
- `stylesheet.css`: responsive layout and badge styling.
- `site.js`: reads public GitHub star counts, with a one-hour browser cache and static fallback.
- `data/ChongyuQu-CV.pdf`: the current resume; replace with a newly exported resume PDF.
- `images/publications/`: original paper figures; sources and crop provenance are recorded in `data/figure-sources.json`.

TACT-KV intentionally has no code link. AdaFuse currently links only to the paper because its repository does not yet contain the implementation.
No API token or other credential is needed for the website. GitHub rate limits or disabled JavaScript leave the fallback star counts visible.

Local preview images are excluded from version control. The original site was based on the Jon Barron academic website layout; the current markup and styles have been rewritten.

## Publish the downloaded package

The repository's default branch is `master`. The ZIP includes all website assets
and the latest resume PDF. No JavaScript build step is required.

Save `ChongyuQu-website.zip` in `~/Downloads`. Use the same terminal for the steps
below (macOS or Linux).

1. Clone the existing repository into a new folder and copy the update:

```sh
cd "$HOME/Downloads" &&
website_workdir="$(mktemp -d "$PWD/website-publish.XXXXXX")" &&
git clone --depth 1 --branch master https://github.com/Chongyu1117/website.git "$website_workdir/repo" &&
unzip -q ChongyuQu-website.zip -d "$website_workdir/unpacked" &&
cp -R "$website_workdir/unpacked/ChongyuQu-website/." "$website_workdir/repo/" &&
cd "$website_workdir/repo"
```

2. Preview the site:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ in your browser. Press Ctrl+C in the terminal when you
finish previewing, then continue in the same terminal.

3. If HTTPS GitHub authentication is not already configured, use GitHub CLI:

```sh
gh auth login --hostname github.com --git-protocol https --web
gh auth setup-git --hostname github.com
```

Sign in as `Chongyu1117`. GitHub CLI installation instructions:
https://github.com/cli/cli#installation (on macOS with Homebrew: `brew install gh`).

4. Review, commit, and push:

```sh
git status --short
git diff --stat
git config user.name "Chongyu Qu"
git config user.email "chongyu.qu@vanderbilt.edu"
git add . &&
git commit -m "Update research profile, publications, and resume" &&
git push origin master
```

The identity settings above apply only to this fresh local clone. Use your usual
GitHub-associated email instead if it differs.

5. Check deployment:

- Actions: https://github.com/Chongyu1117/website/actions
- Website: https://chongyu1117.github.io/website/
- If a publishing source has not been configured, open Settings > Pages and
  choose "Deploy from a branch", branch `master`, folder `/(root)`, then Save.

Official references:
- https://cli.github.com/manual/gh_auth_login
- https://cli.github.com/manual/gh_auth_setup-git
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
