import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GateToConnect - Volunteer Event Marketplace",
  description: "Connecting People, Building Events. Your one-stop platform where event organizers meet verified volunteers and crew — fast, transparent, and simple.",
  keywords: "volunteer, events, marketplace, gigs, event staff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}