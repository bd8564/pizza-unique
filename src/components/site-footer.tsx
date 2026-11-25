import {
  ENAMAD_IMG,
  ENAMAD_URL,
  homeNav,
  innerNav,
  type NavItem,
} from "@/content/site";

function FooterNav({ items }: { items: NavItem[] }) {
  return (
    <div className="footer-nav">
      <ul>
        {items.map((item, index) => (
          <li key={item.href} className={index === 0 ? "active" : undefined}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Copyright() {
  return (
    <>
      <div
        className="copywrite-text"
        style={{ textAlign: "center", paddingTop: 5 }}
      >
        <a href="#" style={{ fontSize: 14, color: "black" }}>
          کلیه حقوق این سایت متعلق به پیتزا سارا اردبیل میباشد
        </a>
      </div>

      <div className="copywrite-text" style={{ textAlign: "center" }}>
        <a href="http://www.aminpardaz.ir">
          طراحی واجرا :گروه نرم افزاری امین پرداز سپاهان www.AminPardaz.ir
        </a>
      </div>

      <div className="copywrite-text" style={{ textAlign: "center" }}>
        <a href="http://foodsoftap.ir">نرم افزار فودسافت</a>
      </div>
    </>
  );
}

export default function SiteFooter({
  variant = "home",
}: {
  variant?: "home" | "inner";
}) {
  if (variant === "home") {
    return (
      <footer className="footer-area">
        <div
          className="row"
          style={{ backgroundColor: "#ff9933", height: 70, margin: 10 }}
        >
          <div style={{ margin: "auto" }}>
            <FooterNav items={homeNav} />
          </div>
        </div>

        <div style={{ width: 121, margin: "auto", paddingTop: 30 }}>
          <a href={ENAMAD_URL} target="_blank" rel="noreferrer">
            <img
              src={ENAMAD_IMG}
              alt=""
              referrerPolicy="origin"
              style={{ cursor: "pointer" }}
            />
          </a>
        </div>

        <div style={{ paddingTop: 50 }}></div>
        <div
          style={{ width: "100%", height: 1, border: "1px solid #eaeaea" }}
        ></div>
        <Copyright />
      </footer>
    );
  }

  return (
    <footer className="footer-area">
      <div className="container">
        <div className="row">
          <div style={{ margin: "auto" }}>
            <FooterNav items={innerNav} />
          </div>
        </div>

        <div
          className="copywrite-text"
          style={{ textAlign: "center", paddingTop: 120 }}
        >
          <a href="#" style={{ fontSize: 14, color: "black" }}>
            کلیه حقوق این سایت متعلق به پیتزا سارا اردبیل میباشد
          </a>
        </div>

        <div className="copywrite-text" style={{ textAlign: "center" }}>
          <a href="http://www.aminpardaz.ir">
            طراحی واجرا :گروه نرم افزاری امین پرداز سپاهان www.AminPardaz.ir
          </a>
        </div>

        <div className="copywrite-text" style={{ textAlign: "center" }}>
          <a href="http://foodsoftap.ir">نرم افزار فودسافت</a>
        </div>
      </div>
    </footer>
  );
}
