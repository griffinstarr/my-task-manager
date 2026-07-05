// ══════════════════════════════════════════════════════
// COMPONENT: TaskStats
// PURPOSE: Displays live total/active/completed counts plus a
//          thin progress bar showing what fraction of tasks
//          are done. This is the "signature element" of the
//          design — a single quiet visual detail (the filling
//          line) rather than a busy dashboard.
// TYPE: Client Component ('use client'). It has no state or
//       events of its own, so strictly speaking it doesn't
//       NEED the directive — but it's nested inside a Client
//       Component tree (TaskBoard), and marking it explicitly
//       keeps its rendering rules consistent with its parent.
// PROPS:
//   total, active, completed — plain numbers computed by
//     TaskBoard from the tasks array. TaskStats never
//     recalculates them itself: it only renders whatever
//     numbers it's handed, keeping this component "dumb" and
//     easy to reason about.
// ══════════════════════════════════════════════════════
'use client';

export default function TaskStats({ total, active, completed }) {
  // Derived purely for display: the percentage done, guarding
  // against a divide-by-zero when the list is empty. This is
  // computed here rather than passed as a prop because it's
  // trivial arithmetic that only TaskStats cares about — no
  // reason to make TaskBoard responsible for it too.
  const percentDone = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline gap-6 font-mono-stat text-sm">
        <Stat label="total" value={total} />
        <Stat label="active" value={active} />
        <Stat label="done" value={completed} />
      </div>

      {/* The progress line: a 2px track with a fill whose width
          is driven directly by percentDone. No border, no
          shadow — just two flat color blocks, in keeping with
          the minimal direction's "no borders or shadows" rule. */}
      <div className="h-[3px] w-full rounded-full bg-[var(--line)]">
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-all"
          style={{ width: `${percentDone}%` }}
        />
      </div>
    </div>
  );
}

// Small local helper — not exported, not a "component" in the
// file-header sense, just a repeated bit of markup factored out
// so the three stats above stay in sync visually.
function Stat({ label, value }) {
  return (
    <span className="text-[var(--ink)]">
      {value}
      <span className="ml-1 text-[var(--ink-soft)]">{label}</span>
    </span>
  );
}
