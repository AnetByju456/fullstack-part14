import Link from "next/link";
import "./globals.css";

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
        <nav>
          <Link href="/">Home</Link>
          {" | "}
          <Link href="/blogs">Blogs</Link>
          {" | "}
          <Link href="/users">Users</Link>
        </nav>

        <hr />

        {children}
      </body>
    </html>
  );
}
