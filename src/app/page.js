// ══════════════════════════════════════════════════════
// COMPONENT: HomePage
// PURPOSE: The route entry for "/". Its only job is to render
//          the interactive TaskBoard inside a page-level layout
//          wrapper (max width, padding).
// TYPE: Server Component — it renders no interactive elements
//       itself. Next.js server-renders this shell, then hands
//       control to TaskBoard (a Client Component) once the
//       page reaches the browser. Splitting it this way means
//       only the interactive part ships extra JS to the client.
// PROPS: none — this is a route file, not a reusable component.
// ══════════════════════════════════════════════════════
import TaskBoard from "@/components/TaskBoard";

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-16 md:py-24">
      {/* mx-auto + max-w centers the content and keeps line
          lengths readable on wide screens — a core "minimal"
          layout decision: whitespace does the framing instead
          of borders or cards. */}
      <div className="mx-auto max-w-2xl">
        <TaskBoard />
      </div>
    </main>
  );
}
