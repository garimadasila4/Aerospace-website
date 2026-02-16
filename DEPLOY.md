# Publish website live (Vercel)

## One-time setup: log in to Vercel

In the project folder, run:

```bash
npx vercel login
```

Your browser will open; sign in with GitHub, GitLab, or email. Then return to the terminal.

---

## Deploy to production (live site)

From the project folder:

```bash
npm run deploy
```

Or:

```bash
npx vercel --prod
```

- First time: Vercel will ask to link the project (answer the prompts; you can accept defaults).
- You’ll get a **live URL** like `https://jet-xxxx.vercel.app` (or your custom domain if you add one in the Vercel dashboard).

---

## Optional: deploy from GitHub (auto-deploy on push)

1. Push your code to GitHub (see [GITHUB_PUSH.md](./GITHUB_PUSH.md)).
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project**.
3. Import your **Aerospace-website** (or Jet) repository.
4. Click **Deploy**. Every push to `main` will deploy automatically.

---

## Quick reference

| Command              | What it does                    |
|----------------------|---------------------------------|
| `npm run deploy`     | Deploy to production (live)     |
| `npm run deploy:preview` | Deploy a preview URL        |
| `npm run build`      | Test production build locally   |
