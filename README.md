# EngineDiag

Browser dashboard for **Yanmar-style** marine / industrial diesel telemetry: RPM, load, coolant, oil pressure, fuel rate, battery voltage, engine hours, optional boost/exhaust, and structured fault messages.

- **Stack:** React 18, TypeScript, Vite 5, Tailwind CSS 3  
- **Data:** Mock diagnostics by default; optional **`GET /diagnostics`** JSON when `VITE_DIAGNOSTICS_API` is set (for NMEA 2000 / J1939 / custom gateways).

## Quick start

```bash
cd enginediag
npm install
npm run dev
```

Open the URL Vite prints (e.g. `http://localhost:5173`).

```bash
npm run build    # production bundle → dist/
npm run preview  # serve dist locally
```

## Environment

Copy `.env.example` to `.env` and set:

| Variable | Purpose |
|----------|---------|
| `VITE_DIAGNOSTICS_API` | Base URL for your backend (no trailing slash). Example: `http://localhost:3001` |

The app requests **`{VITE_DIAGNOSTICS_API}/diagnostics`** and expects JSON matching `src/types/yanmar.ts` (`YanmarDiagnostics`).

## Push to GitHub

```bash
cd enginediag
git init
git add .
git commit -m "Initial commit: EngineDiag dashboard"
```

On GitHub: **New repository** → create the repo (no README if you already committed locally). On the repo page, click **Code** → copy the **HTTPS** URL (it looks like `https://github.com/<you>/<repo>.git`). Then:

```bash
git remote add origin <paste the URL you copied>
git branch -M main
git push -u origin main
```

If `origin` already exists with a bad URL: `git remote remove origin`, then `git remote add origin` again with the copied URL.

`.gitignore` excludes `node_modules`, `dist`, and `.env`.

## Disclaimer

This is a **presentation / integration shell**. It does not connect to Yanmar ECUs directly. Production use requires your own **telemetry bridge** (CAN, NMEA 2000, OEM tools, etc.) and compliance with applicable regulations.

## License

MIT — see [LICENSE](LICENSE).
