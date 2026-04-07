import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const assets = [
  ["public/fonts/ABCDiatypeMono-Medium.otf", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/67ae4b76fd4b83b240a7b432_ABCDiatypeMono-Medium.otf"],
  ["public/fonts/Tobias-Regular.otf", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/67ae4b768dc3c526a356ea61_Tobias-Regular.otf"],
  ["public/fonts/ABCDiatype-Regular.otf", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/67ae4b762ad8d268f535f9cc_ABCDiatype-Regular.otf"],
  ["public/fonts/ABCDiatype-Medium.otf", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/67ae4b76f421ba983256f4ef_ABCDiatype-Medium.otf"],
  ["public/fonts/ABCDiatype-Bold.otf", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/67ae4b764dd4bf620e29e46e_ABCDiatype-Bold.otf"],
  ["public/seo/favicon_light.png", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/67ae95e18c25bd552459f298_favicon_light.png"],
  ["public/seo/favicon_256_dark.jpg", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/67ae95e3130eb8022feaa67e_favicon_256_dark.jpg"],
  ["public/seo/og-home.jpg", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/67ae95c4f2875d523034767e_Group%202147208918.jpg"],
  ["public/images/normal/hero-1.webp", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/6862ab53af5df3cba6df6439_Hero_Image_1.webp"],
  ["public/images/normal/hero-2.webp", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/6862ab5381e5602b690334ed_Hero_Image_2.webp"],
  ["public/images/normal/hero-3.webp", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/6862ab53cc68d0ad5ce1bf5a_Hero_Image_3.webp"],
  ["public/images/normal/hero-4.webp", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/6862ab536b8ba2c5d65f0004_Hero_Image_4.webp"],
  ["public/images/normal/eda-logo.svg", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/68631c588a07804c8b47a18f_Group%202147208995.svg"],
  ["public/images/normal/eda-mock.webp", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/686302993c0f54fb6a2bced0_EDA_Product_Mock2.webp"],
  ["public/images/normal/asics-logo.svg", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/68631c583ba5f0fcf5c22c43_Group%202147208994.svg"],
  ["public/images/normal/asics-mock.webp", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/686302997f7fc2c72f2e4855_ASICS_Product_Mock.webp"],
  ["public/images/normal/showcase-frame.png", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/68502b2f21b31850fb37047e_ANIMATION_FINAL_1-1.png"],
  ["public/images/normal/chip-background.webp", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/67e575d38adc0c0a1923de3b_chip%20background.webp"],
  ["public/images/normal/video-poster.webp", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/6830c8b46f6bc6b325901a1c_Screenshot%202025-05-23%20at%203.12.20%E2%80%AFPM%201.webp"],
  ["public/images/normal/blog-fortune.png", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edcec4/69c3d70955682d13a9dae50f_Screenshot%202026-03-25%20at%208.37.00%E2%80%AFAM.png"],
  ["public/images/normal/blog-verilog.png", "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edcec4/69a4e639b87553c5aa306806_image.png"],
  ["public/videos/normal/display.mp4", "https://cdn.jsdelivr.net/gh/SamCharpentier/normal/Normal_Display%20(3).mp4"],
];

async function downloadFile(targetPath, url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.status} ${response.statusText}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  await mkdir(path.dirname(targetPath), { recursive: true });
  await writeFile(targetPath, buffer);
}

async function main() {
  for (const [targetPath, url] of assets) {
    await downloadFile(targetPath, url);
    console.log(`downloaded ${targetPath}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
