import "./globals.css";
import { ReactNode } from "react";
import { Metadata } from "next";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "MeetingMate AI",
  description: "Voice-first meetings with AI assistance"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 p-6">
            <header className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h1 className="text-2xl font-semibold">MeetingMate AI</h1>
              <nav className="flex items-center gap-3 text-sm text-slate-300">
                <span>Dashboard</span>
                <span>Meetings</span>
              </nav>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="border-t border-slate-900 py-4 text-xs text-slate-500">
              &copy; {new Date().getFullYear()} MeetingMate AI. All rights reserved.
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
