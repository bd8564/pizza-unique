import type { Metadata, Viewport } from "next";
import LegacyScripts from "@/components/legacy-scripts";

export const metadata: Metadata = {
  title: "پیتزا سارا اردبیل",
  description:
    "پیتزا سارا اردبیل، سفارش آنلاین غذا، پیتزا، سوخاری و فست فود در اردبیل.",
  icons: {
    icon: "/img/bg-img/logo/favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa">
      <body className="rtl">
        <link
          rel="stylesheet"
          href="/css/style.css?v=1"
          precedence="default"
        />
        {children}
        <LegacyScripts />
      </body>
    </html>
  );
}
