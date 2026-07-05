# Tasks

A minimal task manager built with Next.js 16, React 19, and Tailwind CSS v4.

## Design direction

**Minimal** — warm paper background, a single deep-teal accent colour, a
serif display face for the header only, monospace numbers in the stats bar,
no borders or box-shadows anywhere, and a sidebar-style filter list instead
of a row of top buttons.

## Features

- Add tasks (validated, no blank entries)
- Toggle done / not done, with a distinct visual style for completed tasks
- Delete individual tasks
- Filter by All / Active / Done
- Live stats bar (total, active, completed) with a progress line
- Clear all completed tasks in one action
- Tasks persist across refreshes via `localStorage`

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
src/
  app/
    layout.js      Root HTML shell + metadata
    page.js         "/" route, renders TaskBoard
    globals.css     Tailwind import + design tokens
  components/
    TaskBoard.js    Owns all task state and logic
    AddTaskForm.js  Controlled input for creating tasks
    FilterBar.js    All/Active/Done filter + clear-completed
    TaskList.js     Maps tasks to TaskCard rows
    TaskCard.js     Single task row (toggle/delete)
    TaskStats.js    Live counts + progress bar
```
## AI Usage Log

- **Asked:** Help scaffolding a Next.js task manager with the seven required features (add, toggle, delete, filter, stats, clear completed, localStorage persistence), plus a custom Tailwind design instead of the workshop's default look.
- **Produced:** A full component breakdown (TaskBoard, AddTaskForm, FilterBar, TaskList, TaskCard, TaskStats) with state lifted up into TaskBoard, plus a "minimal" design direction using a warm background, one teal accent color, and a sidebar filter layout.
- **Changed/Learned:** I rewrote most of the comments in my own words so I could actually explain them, and I had to fix a deprecation warning in `jsconfig.json` (removed the `baseUrl` option since `paths` resolves relative to the config file automatically now). Going through that error taught me that AI-generated config can go stale with newer tool versions, so I can't just assume it's correct without checking the Problems tab.