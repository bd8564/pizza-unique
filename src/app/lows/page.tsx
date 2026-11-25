import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { lowsContent } from "@/content/lows";

export const metadata: Metadata = {
  title: "قوانین ومقررات|پیتزا سارا اردبیل",
};

export default function LowsPage() {
  return (
    <>
      <SiteHeader />

      <div
        style={{
          padding: "100px 0 30px 0",
          textAlign: "center",
          fontSize: 24,
          fontWeight: "bold",
        }}
      >
        قوانین و مقررات
      </div>

      <div
        style={{
          padding: "10px 20px 0 20px",
          textAlign: "right",
          fontSize: 14,
          maxWidth: 1000,
          margin: "auto",
        }}
        dangerouslySetInnerHTML={{ __html: lowsContent }}
      />

      <div style={{ paddingTop: 50 }}></div>

      <SiteFooter variant="inner" />
    </>
  );
}
