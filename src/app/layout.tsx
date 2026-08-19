import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { connection } from "next/server";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingContact } from "@/components/floating-contact";
import { SiteChrome } from "@/components/site-chrome";
import { getSiteContent } from "@/lib/content-repository";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dienmayhailan.vn"),
  title: {
    default: "HẢI LAN - Showroom & Bán Lẻ Điện Máy Cao Cấp",
    template: "%s | Điện Máy Hải Lan",
  },
  description: "Điện máy chính hãng — Giá tốt mỗi ngày. Hệ thống showroom phân phối Tivi, Tủ lạnh, Máy giặt, Điều hòa và Thiết bị bếp chính hãng Samsung, LG, Panasonic, Daikin, Bosch.",
  openGraph: {
    title: "HẢI LAN - Showroom & Bán Lẻ Điện Máy Cao Cấp",
    description: "Điện máy chính hãng, tư vấn giải pháp tận tâm, giao lắp chuyên nghiệp tại nhà.",
    locale: "vi_VN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#4581E2",
  colorScheme: "light",
  interactiveWidget: "resizes-visual",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await connection();
  const settings = getSiteContent().settings;

  return (
    <html lang="vi" className={fontSans.variable}>
      <body className="flex min-h-[100dvh] flex-col bg-[var(--page)] text-[var(--ink)] antialiased">
        <template
          id="design-contract"
          dangerouslySetInnerHTML={{
            __html: "<!-- THESIS: A fast appliance storefront that makes category, price, and stock legible before sales language. OWN-WORLD: committed Hai Lan blue utility chrome, white catalog surfaces, yellow for promotion cues only, compact 4px controls. STORY: Visitors search or enter a category, compare real models, then request a quote with practical delivery information. FIRST VIEWPORT: a blue commerce header leads into a product-led banner, with category shortcuts and the primary catalog action visible immediately. FORM: Vietnamese appliance retail, carried by a high-density catalog rhythm rather than a premium landing page. SEED: d60270ad. FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md. -->",
          }}
        />
        <a href="#main-content" className="sr-only fixed left-4 top-4 z-50 rounded-[var(--radius-sm)] bg-[var(--brand)] px-4 py-2 text-[14px] font-bold text-white focus:not-sr-only">
          Đến nội dung chính
        </a>
        <SiteChrome
          header={<Header contact={settings} />}
          floating={<FloatingContact contact={settings} />}
          footer={<Footer contact={settings} />}
        >
          <main id="main-content" tabIndex={-1} className="flex-1 pb-[calc(env(safe-area-inset-bottom)+80px)] outline-none lg:pb-0">{children}</main>
        </SiteChrome>
      </body>
    </html>
  );
}
