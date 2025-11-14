# TODO Themes (Microsoft, Ola, Swiggy) — React (Vite)

This is a minimal React + Vite TODO list that demonstrates:
- Theme switcher (Microsoft / Ola / Swiggy styles)
- Add, edit, complete, delete tasks
- Filters (All / Active / Completed)
- Persistence in localStorage
- Accessible controls and keyboard interactions

## How to run

1. Install dependencies:
```bash
npm install
```

2. Start dev server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## How to upload to GitHub

```bash
git init
git add .
git commit -m "Initial commit - TODO Themes"
gh repo create todo-themes --public --source=. --remote=origin
git push -u origin main
```

Or create a repo on GitHub web UI and push.

## Notes
- This scaffold uses Vite; node and npm required.
- The small project fits a single-page frontend interview question.
