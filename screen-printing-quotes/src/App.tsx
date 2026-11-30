import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./layout";
import { BlogsPage } from "./pages/BlogsPage";
import { ContactPage } from "./pages/ContactPage";
import { GalleryPage } from "./pages/GalleryPage";
import { HomePage } from "./pages/HomePage";
import { LocationsPage } from "./pages/LocationsPage";
import { ServicePage } from "./pages/ServicePage";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="screen-printing" element={<ServicePage />} />
        <Route path="embroidery" element={<ServicePage />} />
        <Route path="dtf" element={<ServicePage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="locations" element={<LocationsPage />} />
        <Route path="blogs" element={<BlogsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
