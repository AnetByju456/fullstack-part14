import "./globals.css";
import AuthSessionProvider from "./components/SessionProvider";
import NavBar from "./components/NavBar";

export const metadata = {
  title: "Blog List",
  description: "A blog application built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          <NavBar />

          <hr />

          {children}
        </AuthSessionProvider>
      </body>
    </html>
  );
}
