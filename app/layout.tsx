import { Inter } from "next/font/google";
import Header from "@/app/components/Header"
import "./globals.css";
import Footer from "./components/Footer";
import ThemeProvider from "@/app/context/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });







export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}

      >
        <ThemeProvider>
        <Header />
        {children}
        <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
