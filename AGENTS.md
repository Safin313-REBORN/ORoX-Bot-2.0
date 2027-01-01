# Always Push & Deploy ORoX Website Changes

Whenever you finish making and verifying code or content changes in `/home/safin313/.gemini/antigravity/scratch/orox-website`:

1. Run verification (`npx tsc --noEmit` and `npm test`, plus Obscura check if UI changed).
2. Confirm `.env*.local`, `night-watch/`, `mochi-tft-studio/`, and `tsconfig.tsbuildinfo` are NOT staged.
3. Commit the changes with a clear commit message and push to GitHub:
   ```bash
   git add -A && git commit -m "<clear message>" && git push origin main
   ```
4. Deploy to Vercel production:
   ```bash
   vercel --prod --yes
   ```
5. Report the commit hash and live production URL back to the user.
