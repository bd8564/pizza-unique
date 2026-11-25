"use client";

import { useEffect, useState } from "react";
import {
  ORDER_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  sideMenuLinks,
} from "@/content/site";

function MenuIcon({ children }: { children: React.ReactNode }) {
  return <span className="menu-icon">{children}</span>;
}

export default function SiteHeader({ showLogo = false }: { showLogo?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("drawer-open", menuOpen);

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("drawer-open");
    };
  }, [menuOpen]);

  function goToOrder() {
    window.location.assign(ORDER_URL);
  }

  return (
    <>
      <header
        className="header-area"
        style={{
          backgroundImage: "url('/img/core-img/topnavebackground.jpg')",
        }}
      >
        <div style={{ backgroundColor: "#fff", height: 60, position: "relative" }}>
          <div style={{ fontSize: 14, color: "black" }}>
            <a
              href={PHONE_HREF}
              style={{
                color: "#000",
                fontSize: 16,
                position: "absolute",
                left: 0,
                padding: "15px 0 0 10px",
                direction: "ltr",
              }}
            >
              <span
                className="fa fa-phone"
                style={{ padding: "0 10px", fontSize: 20 }}
              ></span>
              {PHONE_DISPLAY}
            </a>
          </div>

          <button
            type="button"
            className="nav-menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="باز کردن منو"
            aria-controls="sideMenu"
            aria-expanded={menuOpen}
            style={{
              position: "absolute",
              right: 10,
              top: 9,
              background: "#0e0e0e20",
              color: "#222",
            }}
          >
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
                width: 21,
              }}
            >
              <span
                style={{
                  height: 2,
                  width: 21,
                  background: "currentColor",
                  borderRadius: 2,
                }}
              ></span>
              <span
                style={{
                  height: 2,
                  width: 21,
                  background: "currentColor",
                  borderRadius: 2,
                }}
              ></span>
              <span
                style={{
                  height: 2,
                  width: 21,
                  background: "currentColor",
                  borderRadius: 2,
                }}
              ></span>
            </span>
          </button>

          <button
            className="sefbut"
            style={{
              position: "absolute",
              right: 60,
              top: 10,
              backgroundColor: "#0e0e0e20",
            }}
            onClick={goToOrder}
          >
            سفارش آنلاین غذا
          </button>
        </div>

        <div
          style={{
            height: 420,
            position: "relative",
            zIndex: 1,
            padding: "50px 30px",
            textAlign: "center",
          }}
        >
          <a href="/">
            {showLogo ? (
              <img
                src="/img/bg-img/logo/336_logo.png"
                alt="لوگوی فست فود"
                style={{
                  width: "100%",
                  height: "auto",
                  maxWidth: 450,
                  paddingTop: 0,
                }}
              />
            ) : null}
          </a>
          <div style={{ paddingTop: 50 }}></div>
          <div style={{ padding: "30px 10px 0px 10px" }}>
            <div className="mnubut" onClick={goToOrder}>
              مشاهده منو و سفارش آنلاین
            </div>
            <div style={{ paddingTop: 10 }}></div>
          </div>
        </div>
      </header>

      <div
        id="menuOverlay"
        className={`menu-overlay${menuOpen ? " show" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      <nav
        id="sideMenu"
        className={`side-menu${menuOpen ? " open" : ""}`}
        aria-label="منوی اصلی"
        aria-hidden={!menuOpen}
      >
        <div className="side-menu-header">
          <button
            type="button"
            className="side-menu-close"
            onClick={() => setMenuOpen(false)}
            aria-label="بستن منو"
          >
            &times;
          </button>

          <h5>منوی رستوران</h5>
          <p>به وب‌سایت ما خوش آمدید</p>
        </div>

        <div className="side-menu-links">
          <div className="menu-section-title">اطلاعات رستوران</div>

          <a href={sideMenuLinks[0].href}>
            <MenuIcon>ⓘ</MenuIcon>
            <span>{sideMenuLinks[0].label}</span>
          </a>

          <a href={sideMenuLinks[1].href}>
            <MenuIcon>☎</MenuIcon>
            <span>{sideMenuLinks[1].label}</span>
          </a>

          <a href={sideMenuLinks[2].href}>
            <MenuIcon>☷</MenuIcon>
            <span>{sideMenuLinks[2].label}</span>
          </a>

          <a href={sideMenuLinks[3].href}>
            <MenuIcon>✉</MenuIcon>
            <span>{sideMenuLinks[3].label}</span>
          </a>

          <div className="menu-section-title">سفارش و خدمات</div>

          <a href={ORDER_URL}>
            <MenuIcon>🛒</MenuIcon>
            <span>سفارش آنلاین غذا</span>
          </a>
        </div>
      </nav>
    </>
  );
}
