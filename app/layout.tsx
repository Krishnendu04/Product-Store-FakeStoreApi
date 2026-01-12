import "./globals.css";
import { ProductProvider } from "@/context/ProductContext";
import Navbar from "@/components/Navbar";

import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Product Store",
  description: "Explore products with search, filter, favorites, and dark mode",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ProductProvider>
          <Navbar />
          {children}
        </ProductProvider>
      </body>
    </html>
  );
}
