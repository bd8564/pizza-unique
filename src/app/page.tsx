import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { slides } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <SiteHeader showLogo />

      <div style={{ padding: "10px 30px" }}></div>

      <div className="hero-area">
        <div className="hero-post-slides owl-carousel">
          {slides.map((slide) => (
            <div className="single-slide" key={slide.src}>
              <div className="blog-thumbnail">
                <a href="#">
                  <img src={slide.src} alt={slide.alt} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ paddingTop: 10 }}></div>

      <SiteFooter variant="home" />
    </>
  );
}
