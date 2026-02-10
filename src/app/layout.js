import "./globals.css";
import { Cinzel } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";


const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Prabhas Spirit",
  description: "Official Spirit Movie Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={cinzel.className}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
