import "./globals.css";
export const metadata = { title: "Ehraz Zaman", description: "Filmmaker, editor and photographer in Bengaluru." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400&display=swap" /></head>
      <body>{children}</body>
    </html>
  );
}
