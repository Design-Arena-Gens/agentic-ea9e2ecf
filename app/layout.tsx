import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Event Staffing Intelligence",
  description: "Predict staffing needs per department for event venues using historical data and scenario planning."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-brand-50 to-white text-slate-900">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">
          <header className="mb-10 rounded-xl bg-white/80 p-6 shadow-sm backdrop-blur">
            <h1 className="text-3xl font-semibold text-brand-700">Event Staffing Intelligence</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Data-driven forecasts for the perfect staffing mix at every event.
            </p>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="mt-10 text-center text-xs text-slate-400">
            Built for operational teams who need precision when everything is on the line.
          </footer>
        </div>
      </body>
    </html>
  );
}
