// ══════════════════════════════════════════════════════
// COMPONENT: FilterBar
// PURPOSE: Lets the user switch which subset of tasks is
//          visible (all / active / done) and clear every
//          completed task in one action. Rendered as a
//          vertical sidebar on desktop and a stacked block
//          on mobile — the layout choice that makes this
//          app's structure different from a plain top-row
//          of buttons.
// TYPE: Client Component ('use client') — its buttons need
//       onClick handlers, which only work in the browser.
// PROPS:
//   filter          — the currently active filter string,
//                      owned by TaskBoard (it's the thing
//                      TaskBoard uses to compute `visible`).
//   onFilterChange  — callback(nextFilter). FilterBar has no
//                      state of its own for this; it just
//                      reports the user's click upward so
//                      TaskBoard can update the one real copy.
//   completedCount  — used only to disable "Clear completed"
//                      when there's nothing to clear.
//   onClearCompleted — callback fired when that button is
//                      clicked; TaskBoard owns the logic for
//                      actually removing completed tasks.
// ══════════════════════════════════════════════════════
'use client';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'done', label: 'Done' },
];

export default function FilterBar({
  filter,
  onFilterChange,
  completedCount,
  onClearCompleted,
}) {
  return (
    <nav className="flex flex-row gap-2 md:w-36 md:flex-col md:gap-1">
      {FILTERS.map(({ key, label }) => {
        // Conditional render logic: each button's own styling
        // branches on whether IT is the active filter. There's
        // no separate "if" block — the ternary inline in
        // className is the conditional render here, swapping
        // the accent-tinted background on for exactly one
        // button at a time.
        const isActive = filter === key;
        return (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className={`rounded-md px-4 py-2 text-left text-sm transition-colors
              ${
                isActive
                  ? 'bg-[var(--accent-soft)] font-medium text-[var(--accent)]'
                  : 'text-[var(--ink-soft)] hover:bg-[var(--accent-soft)]/50'
              }`}
          >
            {label}
          </button>
        );
      })}

      {/* Conditional render: this button only appears at all
          once there's at least one completed task — clearing
          an empty set would be a no-op action with nothing to
          confirm to the user, so we hide it entirely rather
          than show a disabled button. */}
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="mt-2 rounded-md px-4 py-2 text-left text-sm
                     text-[var(--ink-soft)] underline-offset-2
                     hover:text-[var(--accent)] hover:underline
                     md:mt-6"
        >
          Clear completed
        </button>
      )}
    </nav>
  );
}
