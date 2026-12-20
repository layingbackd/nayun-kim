import "./globals.css";

export const metadata = {
  title: "Nayun Kim",
  description:
    "Neo-soul vocalist exploring the space between soulful expression, rhythmic melodies and lyrical storytelling.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/gyj4puv.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
