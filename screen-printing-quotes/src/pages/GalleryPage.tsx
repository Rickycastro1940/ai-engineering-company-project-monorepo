import { gallery } from "../data";
import { PageBanner } from "./ServicePage";

export function GalleryPage() {
  return (
    <>
      <PageBanner title="Gallery" />
      <section className="wrap section">
        <div className="gallery-grid">
          {gallery.map((photo) => (
            <img key={photo.src} src={photo.src} alt={photo.alt} />
          ))}
        </div>
      </section>
    </>
  );
}
