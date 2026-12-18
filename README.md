# React Demo App

A small React application created for practising Git, GitHub, automated testing,
and GitHub Actions.

## Requirements

- Node.js (LTS recommended)
- npm
- Git

## Run it locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Run the tests

```bash
npm test
```

Vitest runs the tests once and exits with a success or failure status.

## Build the application

```bash
npm run build
```

Vite creates the production build in the `dist/` directory.

## Useful practice commands

```bash
git status
git add .
git commit -m "Add React demo app"
git log --oneline
```

## GitHub Actions practice

This starter intentionally does **not** include a `.github/workflows/` file.
Create that directory and your first workflow as part of the exercises.

Suggested first CI goals:

1. Run when code is pushed to GitHub.
2. Run when a pull request is opened or updated.
3. Check out the repository.
4. Set up Node.js.
5. Install dependencies.
6. Run the tests.
7. Build the application.

After running `npm install`, commit the generated `package-lock.json`.
Then you can use `npm ci` in a reproducible CI workflow.
