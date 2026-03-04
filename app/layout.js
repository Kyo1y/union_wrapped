import "./globals.css";

export const metadata = {
  title: "Union Wrapped",
  description: "Your Union College year in review — Spotify Wrapped style.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
