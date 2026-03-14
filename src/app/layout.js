import { Inter, Creepster } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const creepster = Creepster({
  variable: "--font-creepster",
  weight: "400",
  subsets: ["latin"],
});

export const metadata = {
  title: "About | Infuturum 4.0 — Where Technology Meets The Upside Down",
  description: "Infuturum 4.0 is an annual tech club event with a Stranger Things theme, featuring hackathons, workshops, and competitions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${creepster.variable} antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
