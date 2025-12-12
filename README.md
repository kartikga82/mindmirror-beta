# MindMirror Beta

This is a lightweight React demo app (no backend) that stores journal entries and mood logs in browser localStorage.
It includes a small chatbot and a pricing page for demo/survey use.

## How to run locally

1. Install dependencies:
   ```
   npm install
   ```

2. Run dev server:
   ```
   npm run dev
   ```

3. Open the dev URL shown by Vite.

## Deploy (recommended)

### Vercel (from GitHub)
1. Create a GitHub repo and push this project.
2. Sign in to Vercel, import the repo, and deploy (default build command: `npm run build`, output directory: `dist`).
3. Vercel provides a public URL like `https://your-project.vercel.app`.

### Netlify Drop (requires build)
1. Run `npm run build` locally — this creates a `dist` folder.
2. Go to https://app.netlify.com/drop and drag the `dist` folder to get a public URL instantly.

## Notes
- For the demo/survey use-case, no authentication is included.
- Data is stored in the user's browser (localStorage). For production, connect a backend or Firebase.
