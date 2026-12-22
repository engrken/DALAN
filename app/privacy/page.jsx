import Link from "next/link";

export const metadata = {
  title: "Privacy & Device Permissions | RoxasGo",
  description: "How the restricted RoxasGo pilot handles optional device location, camera preview, and external map providers.",
  robots: {index:false, follow:false}
};

export default function PrivacyPage() {
  return (
    <main className="privacyPage">
      <div className="privacyTop">
        <Link href="/" aria-label="Back to RoxasGo home"><img src="/roxasgo-logo.svg" alt="RoxasGo" width="205" height="48" /></Link>
        <Link href="/">Back to pilot</Link>
      </div>
      <article className="privacyCard">
        <span className="eyebrow">RESTRICTED QA PILOT</span>
        <h1>Privacy & device permissions</h1>
        <p className="privacyVersion">RoxasGo v0.8.0 · 22 December 2026</p>
        <p>This release is a limited client-side pilot for testing the commuter interface and optional phone capabilities. It is not a public transport information service. It does not include accounts, community reports, trip sharing, fare estimation, or live vehicle tracking.</p>
        <h2>Device location</h2>
        <ul>
          <li>Location is requested only after you press an explicit location button. RoxasGo uses a one-time browser location request and does not run background or continuous tracking.</li>
          <li>The coordinates remain in the active page state and are not submitted to a RoxasGo application server.</li>
          <li>Coordinates are sent to OpenStreetMap only if you choose to show your device marker. They are sent to Google Maps only if you choose to open directions using your device location as the origin.</li>
          <li>You can clear the location from the page. Closing or refreshing the page also clears the in-memory location state.</li>
        </ul>
        <h2>Camera preview</h2>
        <ul>
          <li>The rear-camera preview starts only after you press Allow camera preview and grant browser permission.</li>
          <li>The preview is displayed in your browser. RoxasGo does not take photos, record video, request microphone access, upload frames, or save camera content.</li>
          <li>The camera is stopped when you leave the device-tools view, move the page to the background, or close the page.</li>
        </ul>
        <h2>External map and directions providers</h2>
        <p>The city map is embedded from OpenStreetMap. If you display your device marker, its coordinates are included in the map request to OpenStreetMap. When you open directions, the origin and destination are sent to Google Maps. Those services operate under their own terms and privacy practices; RoxasGo does not control their handling of requests.</p>
        <h2>Offline support and browser storage</h2>
        <p>The service worker stores only a generic offline fallback page. It does not cache device coordinates, camera content, route inputs, map tiles, API responses, or personal information. This pilot does not use local storage to retain your location or route inputs.</p>
        <h2>Access and pilot limitations</h2>
        <p>This build is restricted by the hosting platform's sign-in protection. Location and camera permissions are governed by your browser and device. Verified public-transport routes, official fares, driver or vehicle identity verification, public alerts, and emergency services are not available in this release.</p>
        <p>For privacy questions about this pilot, contact the project owner through the established project channel. Do not use RoxasGo to submit emergency information.</p>
        <Link href="/">Return to RoxasGo</Link>
      </article>
    </main>
  );
}
