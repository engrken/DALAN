export default function manifest() {
  return {
    id: "/",
    name: "RoxasGo — Roxas City Commuter Guide",
    short_name: "RoxasGo",
    description: "RoxasGo restricted commuter pilot for Roxas City, Capiz. Routes and fares are not yet fully verified.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f5f8fc",
    theme_color: "#087f8c",
    lang: "en",
    icons: [{src: "/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable"}]
  };
}
