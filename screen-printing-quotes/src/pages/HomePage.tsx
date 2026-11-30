import { Link } from "react-router-dom";
import { faqs, gallery, industries, posts, processSteps, reasons, services } from "../data";
import { PHONE_DISPLAY, PHONE_TEL } from "../quoteMessage";

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-copy">
          <h1>Miami Dade Screen Printing</h1>
          <p className="tagline">Your trusted partner for custom apparel and more</p>
          <p>
            At Miami Dade Screen Printing, we bring creativity, quality, and precision to every
            project we undertake. Located in the heart of Miami-Dade County, we specialize in
            transforming ideas into stunning apparel and products through our premium screen
            printing, embroidery, and Direct-to-Film (DTF) printing services. Whether you're a
            business, organization, or individual, we're here to make your vision a reality with
            unmatched craftsmanship and exceptional customer service.
          </p>
          <div className="hero-actions">
            <Link className="btn solid" to="/contact">
              Get in touch
            </Link>
            <a className="btn ghost" href={`tel:${PHONE_TEL}`}>
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Our services</h2>
        <div className="card-grid">
          {services.map((service) => (
            <article key={service.slug} className="service-card">
              <img src={service.image} alt={service.imageAlt} />
              <h3>{service.cardTitle}</h3>
              <p>{service.summary}</p>
              <Link to={`/${service.slug}`}>Read more</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Industries we serve</h2>
          <p>
            Spread your message with stylish, personalized merchandise that leaves a lasting
            impression.
          </p>
          <ul className="pills">
            {industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section">
        <h2>Why choose Miami Dade Screen Printing?</h2>
        <div className="reason-grid">
          {reasons.map((reason) => (
            <article key={reason.title}>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Our process</h2>
          <ol className="process">
            {processSteps.map(([title, text], index) => (
              <li key={title}>
                <strong>
                  {index + 1}. {title}
                </strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section">
        <h2>Gallery</h2>
        <div className="gallery-grid preview">
          {gallery.slice(0, 6).map((photo) => (
            <img key={photo.src} src={photo.src} alt={photo.alt} />
          ))}
        </div>
        <p>
          <Link to="/gallery">See the full gallery</Link>
        </p>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Frequently asked questions</h2>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Recent posts</h2>
        <p>Full articles stay on the shop's site.</p>
        <ul className="post-list">
          {posts.slice(0, 3).map(([title, href]) => (
            <li key={href}>
              <a href={href}>{title}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="closing">
        <div className="wrap">
          <h2>Contact us today!</h2>
          <p>
            Ready to start your custom apparel journey? Reach out to discuss your project. Whether
            you need a quote, design assistance, or have questions about the services, the shop is
            ready to help.
          </p>
          <Link className="btn solid" to="/contact">
            Get a free quote
          </Link>
        </div>
      </section>
    </>
  );
}
