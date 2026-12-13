# AUTOMATING the API Lifecycle: Implementing CI/CD

A working API with an automated CI/CD pipeline. Whenever code is pushed to `main`,
the pipeline automatically builds, tests, and deploys to a live environment.

## Tools Used
- **CI/CD Platform:** GitHub Actions
- **Deployment Target:** Render
- **Testing:** Jest + Supertest
- **Runtime:** Node.js (Express)

## Prerequisites
- Node.js 20+
- A GitHub account
- A Render account (free)

## Run Locally
```bash
npm install
npm test
npm start
```
The API runs at `http://localhost:3000`.
Test the health endpoint: `http://localhost:3000/health`

## Project Structure
```
.
├── src/
│   ├── app.js          # Express app, routes, /health
│   ├── items.js        # Business logic (getAll, findById, create)
│   └── server.js       # Starts the server
├── tests/
│   ├── items.test.js   # Unit tests (business logic)
│   └── api.test.js     # Integration tests (HTTP endpoints)
├── build.js            # Bundles src into dist/ (deployable artifact)
├── .github/workflows/
│   └── ci-cd.yml       # CI/CD pipeline
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Testing
- **Unit tests** (`tests/items.test.js`): test the business logic in `src/items.js`.
- **Integration tests** (`tests/api.test.js`): test the HTTP endpoints via Supertest.

Run them all:
```bash
npm test
```

## Pipeline Steps (Walkthrough)
```
Push to main
  -> Checkout code
  -> Setup Node.js
  -> Install dependencies (npm ci)
  -> Build (npm run build -> dist/)
  -> Run tests  (pipeline stops if tests fail)
  -> Upload artifact (dist/)
  -> Trigger Render deploy
  -> Health check (/health returns 200)
```

## How To Trigger The Pipeline Manually
1. Go to the repository on GitHub.
2. Open the **Actions** tab.
3. Select **CI/CD Pipeline**.
4. Click **Run workflow** and choose the `main` branch.

## Required GitHub Secrets
Set these in **Settings -> Secrets and variables -> Actions**:
- `RENDER_DEPLOY_HOOK` - Render Deploy Hook URL
- `PROD_URL` - Live app URL (e.g. https://myapi.onrender.com)

> If these secrets are not set, the CI stage (build + tests) still runs green
> and the deploy step is skipped until you configure Render.

## Deliverables
1. Working API (this project)
2. Test Suite (`tests/items.test.js` unit + `tests/api.test.js` integration)
3. CI/CD Configuration File (`.github/workflows/ci-cd.yml`)
4. Documentation (this `README.md`)
5. Demonstration (push a small change and watch it deploy)
