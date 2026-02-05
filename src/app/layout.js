import "./globals.css";

export const metadata = {
  title: "Prabhas Spirit Fan Site",
  description: "Fan website for Prabhas Spirit movie",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
