import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechInterviewDB – Real Technical Interview Questions",
  description: "Crowdsourced database of actual technical interview questions by company, role, and difficulty. Prepare smarter with real questions and solution hints."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7dc74a77-9f80-47ee-9e49-2af95f906e2b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
