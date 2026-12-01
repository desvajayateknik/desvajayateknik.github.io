const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");
const galleryRoot = path.join(root, "assets", "galeri");
const imageExtensions = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".webp"]);

function getImages(folder, label) {
  const directory = path.join(galleryRoot, folder);
  return fs.readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, "id"))
    .map((entry) => {
      const encodedName = encodeURIComponent(entry.name);
      const caption = path.parse(entry.name).name.replace(/[_-]+/g, " ").trim();
      return {
        src: `assets/galeri/${folder}/${encodedName}`,
        alt: `${label}: ${caption}`,
        caption
      };
    });
}

const galleryData = {
  portfolio: getImages("portofolio", "Dokumentasi pekerjaan"),
  testimonials: getImages("testimoni", "Testimoni pelanggan")
};
const galleryScript = `window.GALLERY_DATA = ${JSON.stringify(galleryData).replace(/</g, "\\u003c")};\n`;
const siteFiles = ["index.html", "styles.css", "script.js"];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of siteFiles) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

fs.writeFileSync(path.join(root, "gallery-data.js"), galleryScript);
fs.writeFileSync(path.join(output, "gallery-data.js"), galleryScript);
fs.cpSync(galleryRoot, path.join(output, "assets", "galeri"), { recursive: true });

console.log(`Built static site in dist/ (${galleryData.portfolio.length} portfolio photos, ${galleryData.testimonials.length} testimonials).`);
