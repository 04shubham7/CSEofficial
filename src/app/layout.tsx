import "./globals.css";

export const metadata = {
  title: "Department of Computer Science & Engineering · IIIT Bhagalpur",
  description:
    "Official portal for the Department of Computer Science and Engineering at Indian Institute of Information Technology Bhagalpur.",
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
