import { Lexend } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lexend",
  display: "swap",
});

export const metadata = {
  title: "Sage & Ledger — Personal Finance",
  description: "Minimalist personal finance tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={lexend.variable} suppressHydrationWarning>
      <body className="bg-light-background text-light-on-background dark:bg-dark-background dark:text-dark-on-background font-body antialiased">
        {children}
      </body>
    </html>
  );
}
