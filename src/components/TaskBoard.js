// ══════════════════════════════════════════════════════
// COMPONENT: TaskBoard  (the "brain" of the app)
// PURPOSE: Owns the single source of truth — the tasks array
//          and the current filter — and derives everything
//          else (visible list, counts) from that state on
//          every render. Child components never hold their
//          own copy of task data; they receive it as props
//          and report user actions back up through callbacks.
//          This is "lifting state up," the core React pattern
//          for keeping one source of truth instead of several
//          components each tracking their own version of the
//          same data (which would drift out of sync).
// TYPE: Client Component ('use client') — it needs useState
//       and useEffect, both of which only run in the browser.
//       A Server Component cannot use hooks at all.
// PROPS: none — this is the top of the interactive tree.
// ══════════════════════════════════════════════════════
'use client';

import { useState, useEffect } from 'react';
import AddTaskForm from './AddTaskForm';
import FilterBar from './FilterBar';
import TaskList from './TaskList';
import TaskStats from './TaskStats';

export default function TaskBoard() {
  // ── STATE: tasks ─────────────────────────────────────
  // This is the one piece of data the whole app revolves
  // around, so it has to be state (not a plain variable):
  // changing it must trigger a re-render everywhere it's
  // used. It is an array of { id, title, done } objects.
  //
  // Lazy initializer (the () => ... function form instead
  // of a plain value): useState only calls this function on
  // the very first render, not on every re-render. Reading
  // localStorage is comparatively slow and only needs to
  // happen once, so a plain `useState(loadTasks())` would
  // waste work by re-reading storage on every render.
  //
  // The `typeof window === 'undefined'` guard exists because
  // Next.js renders this component once on the server first
  // (to produce the initial HTML) before it ever reaches the
  // browser. `window` and `localStorage` don't exist on the
  // server — referencing them there would crash the render.
  // So: if there's no window, we're on the server and fall
  // back to an empty array; the browser render afterward will
  // pick up the real saved tasks.
  const [tasks, setTasks] = useState(() => {
    if (typeof window === 'undefined') return [];
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  // ── STATE: filter ────────────────────────────────────
  // 'all' | 'active' | 'done'. This is a separate useState
  // call from tasks (rather than nesting it inside one big
  // state object) because the two values change for different
  // reasons and at different times — bundling them would mean
  // every filter click also re-creates the tasks reference
  // unnecessarily, and vice versa.
  const [filter, setFilter] = useState('all');

  // ── EFFECT: persist tasks to localStorage ────────────
  // localStorage is a system that lives OUTSIDE React (the
  // browser's own storage), so writing to it is a "side
  // effect" — useEffect is the hook reserved for synchronizing
  // React state with things React doesn't manage itself.
  //
  // Dependency array [tasks]: this effect re-runs only when
  // the `tasks` reference changes. Since every update to
  // tasks goes through setTasks with a new array (see the
  // handlers below), this correctly fires after every add,
  // toggle, delete, or clear — and does NOT fire when, say,
  // only `filter` changes, which would be wasted work since
  // the filter isn't part of what we persist.
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // ── DERIVED VALUES (deliberately NOT stored in state) ──
  // total/active/completed/visible are all fully computable
  // from tasks + filter alone. If we copied them into their
  // own useState instead, we'd have to remember to update
  // every one of them, by hand, inside every handler below —
  // and any place we forgot would silently show stale numbers.
  // Recomputing them on every render is cheap and guarantees
  // they can never drift out of sync with the real data.
  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;
  const active = total - completed;

  const visible =
    filter === 'active'
      ? tasks.filter((t) => !t.done)
      : filter === 'done'
      ? tasks.filter((t) => t.done)
      : tasks; // 'all'

  // ── HANDLERS (callback props passed DOWN to children) ──
  // Each handler below builds a brand-new array instead of
  // mutating `tasks` in place (e.g. tasks.push(...) or
  // tasks[i].done = true). React decides whether to re-render
  // by comparing the OLD state reference to the NEW one it's
  // given; mutating the existing array keeps the same
  // reference, so React would see "no change" and skip the
  // re-render even though the data changed underneath it.
  // .map() / .filter() / spread (...) all return new arrays,
  // which is exactly the signal React needs.

  // Owned here (not in AddTaskForm) because AddTaskForm has no
  // access to — and shouldn't need to know about — the rest of
  // the task list. It just reports "a new title was submitted"
  // upward, and TaskBoard decides how that becomes a new task.
  function handleAdd(title) {
    setTasks([...tasks, { id: crypto.randomUUID(), title, done: false }]);
  }

  // Owned here because toggling one task requires seeing every
  // other task too (to leave them unchanged) — TaskCard only
  // knows about itself, so it can't build this array alone.
  function handleToggle(id) {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  // Same reasoning as toggle: removing one item means keeping
  // every item that ISN'T this one, which needs the full list.
  function handleDelete(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  // Bulk action — lives in TaskBoard because it acts on the
  // whole collection at once rather than a single task.
  function handleClearCompleted() {
    setTasks(tasks.filter((t) => !t.done));
  }

  // ── RENDER ───────────────────────────────────────────
  return (
    <div className="flex flex-col gap-10">
      {/* Header: serif display face gives the page a calmer,
          editorial feel instead of the default sans-everywhere
          look most generated task apps end up with. */}
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-4xl text-[var(--ink)]">Tasks</h1>
        <p className="text-sm text-[var(--ink-soft)]">
          {total === 0
            ? 'Nothing on your list yet.'
            : `${active} left to do, ${completed} done.`}
        </p>
      </header>

      <TaskStats total={total} active={active} completed={completed} />

      <AddTaskForm onAdd={handleAdd} />

      {/* Sidebar-style filter on desktop, stacked above the
          list on mobile — the layout-decision requirement from
          the brief, done via flex-direction rather than a
          top button row like the workshop version used. */}
      <div className="flex flex-col gap-8 md:flex-row md:gap-12">
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          completedCount={completed}
          onClearCompleted={handleClearCompleted}
        />

        <div className="flex-1">
          <TaskList
            tasks={visible}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}
