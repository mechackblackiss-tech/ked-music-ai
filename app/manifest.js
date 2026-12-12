export default function manifest() {
  return {
    name: "KED MUSIC AI",
    short_name: "KED MUSIC",
    description: "Studio de création musicale IA",
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#10b981",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
