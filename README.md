# Bean There — deploy guide

This folder is a complete, ready-to-deploy web app. It has already been
test-built successfully. Below are two ways to publish it to Vercel — pick one.

Not affiliated with Starbucks. Fan-made drink tracker.

---

## What works vs. what needs a backend (read this first)

This deployed version stores everything in the **browser on each person's
device**. That means:

- ✅ Works fully: the drink catalog, photos, tried tracking, star ratings you
  give, want-to-try / favorites / custom lists, the secret menu, the mod picker.
- ⚠️ Per-device only (NOT shared between users yet): community posts, public
  ratings from "other people," and username uniqueness. Each visitor only sees
  their own. Making these truly multi-user needs a real backend (Supabase,
  Firebase, etc.) — that's the next project, not this deploy.

So this is a real, shippable **single-user** version. Great for launching,
sharing a link, and seeing if people use it — but the "community" features are
placeholders until a backend is added.

---

## Option A — Deploy with the Vercel website (no command line)

Easiest if you're not comfortable with a terminal.

1. Put this whole folder on **GitHub**:
   - Make a free account at https://github.com
   - Create a new repository (call it `bean-there`).
   - Upload every file in this folder to it (GitHub lets you drag-and-drop files
     in the browser: "Add file" → "Upload files"). Do NOT upload the
     `node_modules` or `dist` folders if they exist — they're rebuilt automatically.
2. Go to https://vercel.com and sign up with your GitHub account (free).
3. Click **"Add New… → Project"**, pick your `bean-there` repo, and click
   **Import**.
4. Vercel auto-detects it's a Vite app. Leave all settings default:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
5. Click **Deploy**. Wait ~1 minute.
6. You get a live link like `bean-there-xxxx.vercel.app`. That's your app.
   Open it on your phone and use "Add to Home Screen" so it acts like an app.

To use your own domain (e.g. `beanthere.app`), buy one (~$12/yr) and add it in
Vercel under Project → Settings → Domains.

---

## Option B — Deploy from the command line

If you're comfortable with a terminal and have Node.js installed:

```bash
# from inside this folder
npm install
npm install -g vercel   # one-time
vercel                  # follow the prompts; accept the defaults
vercel --prod           # publishes to your live URL
```

---

## Running it locally first (optional)

To preview on your own computer before deploying:

```bash
npm install
npm run dev
# open the http://localhost:5173 link it prints
```

---

## Project structure

- `index.html` — the page shell
- `src/main.jsx` — startup; includes the `window.storage` → localStorage shim
- `src/BeanThere.jsx` — the entire app
- `src/index.css` — Tailwind styles
- `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js` — build config

## Updating the app later

Edit `src/BeanThere.jsx`, then redeploy (push to GitHub → Vercel auto-rebuilds,
or run `vercel --prod` again).
