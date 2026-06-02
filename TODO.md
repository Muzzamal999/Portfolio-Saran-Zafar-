# Fix Unsafe Frame Load Error on /contact

## Plan

- [x] Identify root cause: `base: "./"` in vite.config.ts causes relative path issues leading to Chrome error page frame load blocks.
- [x] Update `vite.config.ts`: Change `base: "./"` to `base: "/"`.
- [x] Update `App.tsx`: Change `WouterRouter` base prop from `import.meta.env.BASE_URL.replace(/\/$/, "")` to `"/"`.
- [x] Verify edits and mark complete.
