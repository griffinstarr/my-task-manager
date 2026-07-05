// ══════════════════════════════════════════════════════
// COMPONENT: AddTaskForm
// PURPOSE: Lets the user type a new task title and submit it.
//          It does NOT store the task itself — it only knows
//          about its own input text and hands the finished
//          title up to TaskBoard via the onAdd callback.
// TYPE: Client Component ('use client') — uses useState and
//       an onSubmit handler, both browser-only behaviour.
// PROPS:
//   onAdd — function(title: string). Called once per valid
//           submission. Owned by TaskBoard, because TaskBoard
//           is the only component that holds the full task
//           list and knows how to turn a title into a task
//           object (assigning it an id and done: false).
// ══════════════════════════════════════════════════════
'use client';

import { useState } from 'react';

export default function AddTaskForm({ onAdd }) {
  // This input's text is "controlled": its value always comes
  // from state rather than the DOM tracking it independently.
  // It lives here, local to this component, rather than in
  // TaskBoard, because nothing outside this form ever needs to
  // read what the user is mid-typing — only the FINAL submitted
  // title matters to the rest of the app.
  const [title, setTitle] = useState('');

  function handleSubmit(e) {
    // Forms fire a full-page navigation/reload by default when
    // submitted. Since this app is a single page with no server
    // to POST to, that default would wipe out all React state
    // and reload the document — preventDefault() stops the
    // browser from doing that so our own JS handler can run
    // instead.
    e.preventDefault();

    // Validation: reject blank or whitespace-only titles so the
    // list never fills up with empty entries. trim() first so
    // "   " doesn't sneak through as if it were real content.
    const trimmed = title.trim();
    if (!trimmed) return;

    onAdd(trimmed);
    setTitle(''); // Clear the field so it's ready for the next task.
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        // The value/onChange pair is what makes this a
        // controlled input: React state is the only source of
        // truth for what's on screen, so state and the visible
        // text can never disagree with each other.
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task..."
        aria-label="New task title"
        className="flex-1 rounded-md bg-white px-4 py-3 text-[var(--ink)]
                   placeholder:text-[var(--ink-soft)] outline-none
                   focus:ring-2 focus:ring-[var(--accent)]"
      />
      <button
        type="submit"
        className="rounded-md bg-[var(--accent)] px-5 py-3 text-sm
                   font-medium text-white transition-opacity
                   hover:opacity-90"
      >
        Add
      </button>
    </form>
  );
}
