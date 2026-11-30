import { Link, Navigate, useLocation } from "react-router-dom";
import { services } from "../data";
import { ContactForm } from "./ContactForm";

export function ServicePage() {
  const { pathname } = useLocation();
  const service = services.find((item) => pathname === `/${item.slug}`);
  if (!service) return <Navigate to="/" replace />;

  return (
    <>
      <PageBanner title={service.title} />
      <section className="wrap section split">
        <article>
          <img className="feature" src={service.image} alt={service.imageAlt} />
          <p>{service.summary}</p>
          <ul>
            {service.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p>{service.closing}</p>
          <p>
            <Link to="/contact">Request a quote</Link>
          </p>
        </article>
        <ContactForm />
      </section>
    </>
  );
}

export function PageBanner({ title }: { title: string }) {
  return (
    <div className="page-banner">
      <h1>{title}</h1>
    </div>
  );
}
