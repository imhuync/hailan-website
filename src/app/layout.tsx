import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CatalogProvider } from "@/components/catalog-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const geist = localFont({
  src: "./fonts/geist-latin-ext.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hailan.vn"),
  title: { default: "Điện Máy Hải Lan | Điện máy chính hãng", template: "%s | Điện Máy Hải Lan" },
  description: "Mua máy lạnh, tivi, tủ lạnh, máy giặt và đồ gia dụng chính hãng tại Điện Máy Hải Lan.",
  openGraph: { title: "Điện Máy Hải Lan", description: "Điện máy chính hãng, tư vấn dễ hiểu và giao hàng linh hoạt.", locale: "vi_VN", type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={geist.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html:`try{var t=localStorage.getItem("hailan-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}}catch(e){}`}} />
      </head>
      <body><CatalogProvider><a className="skip-link" href="#main-content">Bỏ qua đến nội dung</a><Header /><main id="main-content" tabIndex={-1}>{children}</main><Footer /></CatalogProvider></body>
    </html>
  );
}
