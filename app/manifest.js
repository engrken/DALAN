export default function manifest() {
  return {
    id: "/",
    name: "RoxasGo — Roxas City Commuter Guide",
    short_name: "RoxasGo",
    description: "Restricted Roxas City pilot. Routes and fares are not yet verified.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f3f8fa",
    theme_color: "#087f8c",
    lang: "en",
    icons: [{src:"/favicon.svg", sizes:"any", type:"image/svg+xml", purpose:"any"}]
  };
}
