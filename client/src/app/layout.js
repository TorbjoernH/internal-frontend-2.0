import "./globals.css";



export const metadata = {
  title: "Trailblaze",
  description: "Trailblaze internel website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        {children}
        
      </body>
    </html>
  );
}
