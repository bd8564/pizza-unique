import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "درباره ما|پیتزا سارا اردبیل",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <div
        style={{
          padding: "200px 0 30px 0",
          textAlign: "center",
          fontSize: 24,
          fontWeight: "bold",
        }}
      >
        درباره ما
      </div>

      <div className="big-posts-area mb-50">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-md-6">
              <div className="big-post-content text-center mb-50">
                <a href="#" className="post-title">
                  درباره ما
                </a>
                <p>با تشکر</p>
                <p>÷مدیریت مجموعه پیتزا سارا اردبیل</p>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <div className="big-post-thumbnail mb-50">
                <img
                  src="/img/bg-img/logo/aboutus_pic.jpg"
                  alt="عکس مجموعه"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ paddingTop: 50 }}></div>

      <SiteFooter variant="inner" />
    </>
  );
}
