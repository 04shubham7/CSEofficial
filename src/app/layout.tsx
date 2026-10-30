import "./globals.css";

export const metadata = {
  title: "CSE Department - IIIT Bhagalpur",
  description: "Official website for the Department of Computer Science and Engineering",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <nav className="bg-blue-900 text-white p-4 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">IIIT Bhagalpur | CSE</h1>
            <div className="space-x-6">
              <a href="/" className="hover:text-blue-200 transition-colors">Home</a>
              <a href="/faculty" className="hover:text-blue-200 transition-colors">Faculty</a>
            </div>
          </div>
        </nav>
        <main className="container mx-auto p-4 min-h-screen mt-6">
          {children}
        </main>
        <footer className="bg-gray-800 text-white p-6 text-center mt-12">
          <p>&copy; 2026 IIIT Bhagalpur - CSE Department.</p>
        </footer>
      </body>
    </html>
  );
}