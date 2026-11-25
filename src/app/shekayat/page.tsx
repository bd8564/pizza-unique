import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "ثبت شکایات|پیتزا سارا اردبیل",
};

export default function ShekayatPage() {
  return (
    <>
      <SiteHeader />

      <div
        className="contact-form-area mb-70"
        style={{ padding: 30, maxWidth: 1000, margin: "auto" }}
      >
        <h4 className="mb-50" style={{ padding: "50px 0" }}>
          ثبت شکایات و نظرات
        </h4>

        <p>
          درصورتیکه در هر یک از مراحل ثبت سفارش ,پرداخت ,صدور و تایید فاکتور,حمل
          و تحویل کالا دچار مشکل شده اید ویا هرگونه شکایتی از نحوه برخورد پرسنل
          رستوران یا پیکهای حامل دارید ویا حتی از کیفیت غذاها و سفارشات تحویل
          شده راضی نیستید میتوانید شکایت خود را در قالب پیام برای ما ایمیل
          نمایید تا در اسرع وقت به آن رسیدگی گردد همچنین درصورت تمایل میتوانید
          بوسیله شماره تلفنهای درج شده در قسمت ارتباط با ما نسبت به مطرح کردن
          شکایت خود بصورت تلفنی اقدام فرمایید.
        </p>

        <form action="#" method="post" style={{ paddingTop: 50 }}>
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
                  placeholder="متن و موضوع شکایت یا نظر "
                ></textarea>
              </div>
            </div>
            <div className="col-12">
              <button className="btn bueno-btn mt-30" type="submit">
                ثبت شکایت
              </button>
            </div>
          </div>
        </form>
      </div>

      <div style={{ paddingTop: 50 }}></div>

      <SiteFooter variant="inner" />
    </>
  );
}
