import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import {
  ADDRESS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAP_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/content/site";

export const metadata: Metadata = {
  title: "ارتباط با ما|پیتزا سارا اردبیل",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <section className="contact-area section-padding-100">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8 col-xl-9">
              <div className="contact-content mb-100">
                <h4 className="mb-50">با ما در تماس باشید</h4>
                <p>
                  لطفا نظرات، پیشنهادات و انتقادات سازنده خود را با ما در میان
                  بگذارید.
                </p>

                <div className="row align-items-center mt-30 mb-50">
                  <div className="col-12 col-lg-4">
                    <div className="single-contact-info d-flex align-items-center">
                      <div className="icon mr-15">
                        <img src="/img/core-img/placeholder.png" alt="" />
                      </div>
                      <p>{ADDRESS}</p>
                    </div>

                    <div className="single-contact-info d-flex align-items-center">
                      <div className="icon mr-15">
                        <img src="/img/core-img/smartphone.png" alt="" />
                      </div>
                      <p>
                        <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
                      </p>
                    </div>

                    <div className="single-contact-info d-flex align-items-center">
                      <div className="icon mr-15">
                        <img src="/img/core-img/message.png" alt="" />
                      </div>
                      <p>
                        <a
                          href={INSTAGRAM_URL}
                          style={{
                            fontWeight: "bold",
                            color: "black",
                            direction: "ltr",
                          }}
                        >
                          {INSTAGRAM_HANDLE}@
                        </a>
                      </p>
                    </div>

                    <div className="single-contact-info d-flex align-items-center">
                      <div className="icon mr-15">
                        <img src="/img/core-img/alarm-clock.png" alt="saat" />
                      </div>
                      <p></p>
                    </div>
                  </div>

                  <div className="col-12 col-lg-8">
                    <div className="map-area">{MAP_URL}</div>
                  </div>
                </div>

                <div className="contact-form-area mb-70">
                  <h4 className="mb-50">ارسال پیام</h4>

                  <form action="#" method="post">
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="form-group">
                          <input
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                            placeholder="نام شما"
                          />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="form-group">
                          <input
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            placeholder="پست الکترونیک"
                          />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-group">
                          <textarea
                            name="message"
                            className="form-control"
                            id="message"
                            cols={30}
                            rows={10}
                            placeholder="متن پیام"
                          ></textarea>
                        </div>
                      </div>
                      <div className="col-12">
                        <button className="btn bueno-btn mt-30" type="submit">
                          ارسال پیام
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ paddingTop: 50 }}></div>

      <SiteFooter variant="inner" />
    </>
  );
}
