import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Department of Computer Science & Engineering · IIIT Bhagalpur",
  description:
    "Official portal for the Department of Computer Science and Engineering at Indian Institute of Information Technology Bhagalpur.",
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Department of Computer Science & Engineering · IIIT Bhagalpur",
    description:
      "Academic programmes, faculty directory, research tracks, events, notices, and achievements at CSE, IIIT Bhagalpur.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
