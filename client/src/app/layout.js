import "./(global)/styles/globals.css";

export const metadata = {
  title: "Trailblaze",
  description: "Trailblaze internel website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="da">
      <body>{children}</body>
    </html>
  );
}
