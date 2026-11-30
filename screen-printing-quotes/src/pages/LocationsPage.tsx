import { cities, cityUrl } from "../data";
import { PageBanner } from "./ServicePage";

export function LocationsPage() {
  return (
    <>
      <PageBanner title="Locations" />
      <section className="wrap section">
        <p>
          The shop is in Miami and serves Miami-Dade, Broward, and Palm Beach, with pages for
          Jacksonville, Orlando, and Tampa as well. City pages on the live site describe local
          service. This list links to those pages instead of copying them.
        </p>
        <ul className="city-grid">
          {cities.map((city) => (
            <li key={city}>
              <a href={cityUrl(city)}>{city}</a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
