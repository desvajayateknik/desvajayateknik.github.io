const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

function renderGallery(containerId, images, emptyMessage) {
  const gallery = document.getElementById(containerId);
  if (!gallery) return;

  if (!Array.isArray(images) || images.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "gallery-empty";
    emptyState.textContent = emptyMessage;
    gallery.append(emptyState);
    return;
  }

  for (const image of images) {
    const figure = document.createElement("figure");
    figure.className = "gallery-card";

    const img = document.createElement("img");
    img.src = image.src;
    img.alt = image.alt;
    img.loading = "lazy";
    img.decoding = "async";

    const caption = document.createElement("figcaption");
    caption.textContent = image.caption;

    figure.append(img, caption);
    gallery.append(figure);
  }
}

const galleryData = window.GALLERY_DATA ?? {};
renderGallery(
  "portfolio-gallery",
  galleryData.portfolio,
  "Belum ada foto pekerjaan. Tambahkan foto ke assets/galeri/portofolio/."
);
renderGallery(
  "testimonial-gallery",
  galleryData.testimonials,
  "Belum ada testimoni. Tambahkan gambar ke assets/galeri/testimoni/."
);
