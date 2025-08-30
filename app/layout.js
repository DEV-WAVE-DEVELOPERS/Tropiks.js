import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: "Tropiks",
  description: "Restaurant and Grill",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`layout`}>
        <header>
          <Header></Header>
        </header>
        <div>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
