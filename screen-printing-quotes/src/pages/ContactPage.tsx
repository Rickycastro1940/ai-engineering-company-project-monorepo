import { DAYS, HOURS, MAPS_URL, PHONE_DISPLAY, PHONE_TEL, SHOP_EMAIL } from "../quoteMessage";
import { ContactForm } from "./ContactForm";
import { PageBanner } from "./ServicePage";

export function ContactPage() {
  return (
    <>
      <PageBanner title="Contact us" />
      <section className="wrap section split contact-page">
        <div className="facts">
          <Fact title="Address" href={MAPS_URL} text="Miami, FL" />
          <Fact title="Phone" href={`tel:${PHONE_TEL}`} text={PHONE_DISPLAY} />
          <Fact title="Email" href={`mailto:${SHOP_EMAIL}`} text={SHOP_EMAIL} />
          <div className="fact">
            <h2>Working hours</h2>
            <ul>
              {DAYS.map((day) => (
                <li key={day}>
                  {day}: {HOURS}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}

function Fact({ title, href, text }: { title: string; href: string; text: string }) {
  return (
    <div className="fact">
      <h2>{title}</h2>
      <a href={href}>{text}</a>
    </div>
  );
}
