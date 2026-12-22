import "./globals.css";

export const metadata = {
  title: "RoxasGo | Roxas City Commuter Guide",
  description: "A restricted, client-side Roxas City commuter pilot. Transport routes, official fares, and live vehicle information are not yet verified.",
  applicationName: "RoxasGo",
  manifest: "/manifest.webmanifest",
  robots: {index:false, follow:false},
  icons: {icon:"/favicon.svg", shortcut:"/favicon.svg", apple:"/favicon.svg"}
};

export const viewport = {width:"device-width", initialScale:1, themeColor:"#087f8c"};

export default function RootLayout({children}) {
  return <html lang="en"><body>{children}</body></html>;
}
