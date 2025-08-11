# Resell Gen (Full Working)

A minimal Next.js app you can deploy on Vercel. Paste notes + optional image URLs, click **Generate**, and get platform-ready blocks for Depop, eBay, Poshmark, and Mercari. Titles aim for ~80 characters with no emojis. Includes pricing suggestions.

## Quick Start (Vercel + GitHub)

1. Create a new GitHub repo (empty) and upload the contents of this folder.
2. In Vercel, **Add New Project → Import** your repo.
3. Add an environment variable:
   - `OPENAI_API_KEY` = your OpenAI API key
4. Deploy.

## Local Dev (optional)

```bash
npm install
npm run dev
# open http://localhost:3000
```

## File Structure

- `app/page.tsx` – simple UI (no Tailwind)
- `app/api/generate/route.ts` – API route calling OpenAI, returns JSON
- `package.json` / `next.config.js` / `tsconfig.json` – standard Next.js config

## Notes

- Uses the Chat Completions endpoint and `gpt-4o` model by default. You can change it in `route.ts`.
- Image uploads are not included—paste hosted URLs (one per line) if you want the prompt to reference images.
- Make sure your **Vercel project → Settings → Environment Variables** has `OPENAI_API_KEY` set before running.
