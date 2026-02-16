# Push to GitHub — Aerospace website

A new repository page should have opened in your browser.

## 1. Create the repository on GitHub

- **Repository name:** `Aerospace-website` (or "Aerospace website" — GitHub will suggest the URL)
- Leave **Public** selected.
- Do **not** add a README, .gitignore, or license (this project already has them).
- Click **Create repository**.

## 2. Push your code

In the terminal, from the project folder (`Jet`), run (replace `YOUR_GITHUB_USERNAME` with your GitHub username):

```bash
cd /Users/garimadasila/Jet
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/Aerospace-website.git
git branch -M main
git push -u origin main
```

If you use SSH:

```bash
git remote add origin git@github.com:YOUR_GITHUB_USERNAME/Aerospace-website.git
git branch -M main
git push -u origin main
```

After the first push, you can use `git push` for future updates.
