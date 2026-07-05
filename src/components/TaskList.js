// ══════════════════════════════════════════════════════
// COMPONENT: TaskList
// PURPOSE: Renders the current (already-filtered) array of
//          tasks as a list of TaskCard rows, or an empty-state
//          message when there's nothing to show. It doesn't
//          decide WHICH tasks to show — TaskBoard already
//          filtered that before passing them down — TaskList
//          only knows how to lay out whatever array it's given.
// TYPE: Client Component ('use client') — nested under the
//       Client Component tree; it forwards onToggle/onDelete
//       callbacks straight through to each TaskCard.
// PROPS:
//   tasks    — the already-filtered array to render.
//   onToggle — callback(id), forwarded to each TaskCard.
//   onDelete — callback(id), forwarded to each TaskCard.
//   Both callbacks are owned by TaskBoard, not TaskList: this
//   component has no idea HOW toggling or deleting works, it
//   just wires the click on the right card to the right id.
// ══════════════════════════════════════════════════════
'use client';

import TaskCard from './TaskCard';

export default function TaskList({ tasks, onToggle, onDelete }) {
  // Conditional render: an empty filtered list could mean two
  // different things (no tasks exist at all, or a filter is
  // just hiding all of them) but the visible cue is the same
  // either way — show a quiet placeholder instead of a blank
  // gap, so the layout doesn't look broken.
  if (tasks.length === 0) {
    return (
      <p className="py-8 text-sm text-[var(--ink-soft)]">
        Nothing here.
      </p>
    );
  }

  return (
    <ul className="flex flex-col">
      {/* .map() over the tasks array is what actually produces
          the rows. The `key={task.id}` prop (not the array
          index) tells React which DOM node corresponds to
          which task across re-renders — using the stable id
          means toggling one task doesn't cause React to think
          every OTHER row changed identity too. */}
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          done={task.done}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
