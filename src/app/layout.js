// ══════════════════════════════════════════════════════
// COMPONENT: RootLayout
// PURPOSE: The top-level HTML shell Next.js wraps every page
//          in. It sets the <html>/<body> tags and page-wide
//          metadata (title, description) shown in the browser
//          tab and search results.
// TYPE: Server Component — layouts are server-rendered by
//       default in the App Router. It has no interactivity
//       of its own (no useState/onClick), so it never needs
//       the 'use client' directive.
// PROPS: children — whatever page is currently being rendered
//        inside this layout (here, just app/page.js).
// ══════════════════════════════════════════════════════
import "./globals.css";

export const metadata = {
  title: "Tasks",
  description: "A minimal task manager built with Next.js and Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
