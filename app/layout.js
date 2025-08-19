import "./globals.css";
export const metadata = {
  title: "Tripora | Discover the World, Your Way",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
