import "maplibre-gl/dist/maplibre-gl.css";
import "./globals.css";

export const metadata = {
  title: "RoxasGo | Roxas City Commuter Guide",
  description: "RoxasGo is a restricted prelaunch commuter pilot for Roxas City, Capiz. Route information is not yet verified and fare references remain provisional.",
  applicationName: "RoxasGo",
  manifest: "/manifest.webmanifest",
  robots: {index: false, follow: false},
  icons: {icon: "/favicon.svg", apple: "/favicon.svg"}
};

export const viewport = {themeColor: "#087f8c", width: "device-width", initialScale: 1};

export default function RootLayout({children}) {
  return <html lang="en"><body>{children}</body></html>;
}
