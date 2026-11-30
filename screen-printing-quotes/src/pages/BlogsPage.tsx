import { posts } from "../data";
import { PageBanner } from "./ServicePage";

export function BlogsPage() {
  return (
    <>
      <PageBanner title="Blogs" />
      <section className="wrap section">
        <p>These open the original articles on miamidadescreenprinting.com. The text is not copied here.</p>
        <ul className="post-list">
          {posts.map(([title, href]) => (
            <li key={href}>
              <a href={href}>{title}</a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
