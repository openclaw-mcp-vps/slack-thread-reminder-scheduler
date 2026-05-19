import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlackRemind – Schedule Slack Thread Reminders",
  description: "Schedule reminders for Slack threads that need follow-up. Natural language scheduling for team leads and project managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="199a12de-73d1-487e-a1d6-9839e14e3280"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
