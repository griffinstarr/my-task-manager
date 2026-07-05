// ══════════════════════════════════════════════════════
// COMPONENT: TaskCard
// PURPOSE: Renders exactly one task — its title and two
//          actions (toggle done, delete). It holds no state
//          of its own; every value it shows comes from props,
//          and every action it fires just reports "id X was
//          clicked" upward without touching any array itself.
// TYPE: Client Component ('use client') — its buttons need
//       onClick handlers.
// PROPS:
//   id       — the task's unique identifier (crypto.randomUUID,
//              assigned once in TaskBoard.handleAdd).
//   title    — the task text to display.
//   done     — boolean; drives the conditional strikethrough
//              styling below.
//   onToggle — callback(id). Owned by TaskBoard: flipping
//              `done` requires rebuilding the whole tasks
//              array with .map(), which only TaskBoard has
//              access to. TaskCard just tells it WHICH id.
//   onDelete — callback(id). Same reasoning as onToggle —
//              removing an item needs the full array via
//              .filter(), which lives in TaskBoard.
// ══════════════════════════════════════════════════════
'use client';

export default function TaskCard({ id, title, done, onToggle, onDelete }) {
  // Conditional render via a ternary: the condition is simply
  // the `done` boolean. When true, the title gets a strike-
  // through and fades to the muted color so completed items
  // visually recede without disappearing — the brief requires
  // completed tasks to "display visually differently," and
  // this is the one line that satisfies it.
  const titleClass = done
    ? 'text-[var(--ink-soft)] line-through'
    : 'text-[var(--ink)]';

  return (
    // No border, no shadow — the "minimal" direction's rule.
    // Separation between rows comes from a thin hairline
    // border-bottom only (the one exception: a 1px hairline
    // reads as spacing, not as a "card" boundary the way a
    // full border + shadow would).
    <li className="flex items-center justify-between gap-4 border-b border-[var(--line)] py-4">
      <button
        onClick={() => onToggle(id)}
        className={`flex-1 text-left text-[15px] ${titleClass}`}
        aria-pressed={done}
      >
        {title}
      </button>

      <button
        onClick={() => onDelete(id)}
        aria-label={`Delete "${title}"`}
        className="text-sm text-[var(--ink-soft)] hover:text-[var(--accent)]"
      >
        Delete
      </button>
    </li>
  );
}
