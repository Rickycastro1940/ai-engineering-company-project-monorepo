import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { services } from "./data";
import { DAYS, HOURS, MAPS_URL, PHONE_DISPLAY, PHONE_TEL, SHOP_EMAIL, SHOP_SITE } from "./quoteMessage";

export function Layout() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/" className="logo-link" onClick={close}>
            <img src="/media/logo.webp" alt="Miami Dade Screen Printing" />
          </NavLink>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
          <nav id="site-nav" className={open ? "site-nav open" : "site-nav"} aria-label="Primary">
            <NavLink to="/" end onClick={close}>
              Home
            </NavLink>
            <div className="services-menu">
              <span>Our services +</span>
              <div className="services-pop">
                {services.map((service) => (
                  <NavLink key={service.slug} to={`/${service.slug}`} onClick={close}>
                    {service.nav}
                  </NavLink>
                ))}
              </div>
            </div>
            <NavLink to="/locations" onClick={close}>
              Locations
            </NavLink>
            <NavLink to="/blogs" onClick={close}>
              Blogs
            </NavLink>
            <NavLink to="/gallery" onClick={close}>
              Gallery
            </NavLink>
            <NavLink to="/contact" onClick={close}>
              Contact us
            </NavLink>
          </nav>
          <a className="call-now" href={`tel:${PHONE_TEL}`}>
            Call us now
          </a>
        </div>
      </header>
      <Outlet />
      <section className="contact-band">
        <div className="wrap contact-grid">
          <ContactFact label="Address" value="Miami, FL" href={MAPS_URL} />
          <ContactFact label="Phone" value={PHONE_DISPLAY} href={`tel:${PHONE_TEL}`} />
          <ContactFact label="Email" value={SHOP_EMAIL} href={`mailto:${SHOP_EMAIL}`} />
          <div>
            <h2>Working hours</h2>
            <ul>
              {DAYS.map((day) => (
                <li key={day}>
                  <span>{day}</span>
                  <span>{HOURS}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="wrap footer-row">
          <nav aria-label="Footer">
            <NavLink to="/">Home</NavLink>
            {services.map((service) => (
              <NavLink key={service.slug} to={`/${service.slug}`}>
                {service.nav}
              </NavLink>
            ))}
            <NavLink to="/locations">Locations</NavLink>
            <NavLink to="/contact">Contact us</NavLink>
            <a href={`${SHOP_SITE}/privacy-policy/`}>Privacy policy</a>
            <a href={`${SHOP_SITE}/terms-and-conditions/`}>Terms and conditions</a>
          </nav>
          <div className="social">
            <a href="https://www.facebook.com/miamidadescreenprinting/">Facebook</a>
            <a href="https://www.youtube.com/@MiamiDadeScreenPrinting">YouTube</a>
            <a href="https://pin.it/6Uk7Bzbln">Pinterest</a>
          </div>
        </div>
      </footer>
    </>
  );
}

function ContactFact({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <div>
      <h2>{label}</h2>
      <a href={href}>{value}</a>
    </div>
  );
}
