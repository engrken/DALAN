"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { buildGoogleMapsDirectionsUrl, buildOpenStreetMapEmbedUrl, isValidCoordinates } from "../lib/pilot-location.mjs";

const places = ["Filamer Christian University", "Roxas City Integrated Transport Terminal", "Roxas City Plaza", "SM City Roxas"];

export default function Home() {
  const [activeView, setActiveView] = useState("plan");
  const [origin, setOrigin] = useState("Filamer Christian University");
  const [destination, setDestination] = useState("Roxas City Integrated Transport Terminal");
  const [position, setPosition] = useState(null);
  const [locationStatus, setLocationStatus] = useState("");
  const [gettingLocation, setGettingLocation] = useState(false);
  const [showPositionOnMap, setShowPositionOnMap] = useState(false);
  const [directionsStatus, setDirectionsStatus] = useState("");
  const [cameraStatus, setCameraStatus] = useState("");
  const [cameraActive, setCameraActive] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const mapUrl = useMemo(() => buildOpenStreetMapEmbedUrl(showPositionOnMap ? position : null), [showPositionOnMap, position]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraActive(false);
  }, []);

  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js", {scope:"/"}).catch(() => {});
    const captureInstallPrompt = event => { event.preventDefault(); setInstallPrompt(event); };
    const markInstalled = () => { setInstalled(true); setInstallPrompt(null); };
    window.addEventListener("beforeinstallprompt", captureInstallPrompt);
    window.addEventListener("appinstalled", markInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", captureInstallPrompt);
      window.removeEventListener("appinstalled", markInstalled);
    };
  }, []);

  useEffect(() => {
    const stopWhenHidden = () => {
      if (document.hidden) {
        stopCamera();
        setCameraStatus("Camera stopped because RoxasGo was moved to the background.");
      }
    };
    window.addEventListener("pagehide", stopCamera);
    document.addEventListener("visibilitychange", stopWhenHidden);
    return () => {
      window.removeEventListener("pagehide", stopCamera);
      document.removeEventListener("visibilitychange", stopWhenHidden);
      if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
    };
  }, [stopCamera]);

  useEffect(() => {
    if (activeView !== "tools" && streamRef.current) stopCamera();
  }, [activeView, stopCamera]);

  function requestLocation() {
    if (!navigator.geolocation) { setLocationStatus("This browser does not support device location."); return; }
    setGettingLocation(true);
    setLocationStatus("Waiting for your permission and a location fix...");
    navigator.geolocation.getCurrentPosition(
      result => {
        const nextPosition = {
          latitude: result.coords.latitude,
          longitude: result.coords.longitude,
          accuracy: Math.round(result.coords.accuracy)
        };
        if (!isValidCoordinates(nextPosition)) {
          setLocationStatus("The browser returned an invalid location. Please try again.");
          setGettingLocation(false);
          return;
        }
        setPosition(nextPosition);
        setShowPositionOnMap(false);
        setLocationStatus("One-time location received. It has not been sent to RoxasGo.");
        setGettingLocation(false);
      },
      error => {
        const message = error.code === 1
          ? "Location permission was denied. RoxasGo can still be used without it."
          : "A location fix was unavailable. Check GPS settings and try again.";
        setLocationStatus(message);
        setGettingLocation(false);
      },
      {enableHighAccuracy:false, timeout:12000, maximumAge:60000}
    );
  }

  function clearLocation() {
    setPosition(null);
    setShowPositionOnMap(false);
    if (origin === "My device location") setOrigin("");
    setLocationStatus("Device location cleared from this page.");
    setDirectionsStatus("");
  }

  function useDeviceAsOrigin() {
    if (!position) {
      setDirectionsStatus("Allow device location first, or enter a starting point manually.");
      return;
    }
    setOrigin("My device location");
    setDirectionsStatus("Device location selected as the origin. It is sent to Google only when you open directions.");
    setActiveView("plan");
  }

  function openExternalDirections() {
    const start = origin.trim() === "My device location" && position
      ? position.latitude + "," + position.longitude
      : origin.trim();
    if (!start || !destination.trim()) { setDirectionsStatus("Enter both a starting point and a destination."); return; }
    if (origin.trim() === "My device location" && !position) {
      setDirectionsStatus("Allow device location again, or enter a starting point manually.");
      return;
    }
    const url = buildGoogleMapsDirectionsUrl(start, destination.trim());
    window.open(url, "_blank", "noopener,noreferrer");
    setDirectionsStatus("Google Maps opened separately. Google receives the origin and destination you selected.");
  }

  async function openCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraStatus("Camera preview is not supported by this browser.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false});
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      setCameraActive(true);
      setCameraStatus("Rear-camera preview is active on this device. RoxasGo does not record or transmit it.");
    } catch {
      setCameraStatus("Camera access was not granted or the rear camera is unavailable.");
    }
  }

  function handleStopCamera() {
    stopCamera();
    setCameraStatus("Camera stopped. No image or video was saved by RoxasGo.");
  }

  async function installApp() {
    if (!installPrompt) return;
    try { await installPrompt.prompt(); setInstallPrompt(null); }
    catch { setInstallPrompt(null); }
  }

  const directionsDisabled = !destination.trim() || !origin.trim() || (origin.trim() === "My device location" && !position);

  return (
    <main className="pilotApp">
      <header className="siteHeader">
        <Link href="/" className="brandLink" aria-label="RoxasGo home">
          <img className="brandLogo" src="/roxasgo-logo.svg" alt="RoxasGo — Roxas City Commuter Guide" width="250" height="58" />
        </Link>
        <div className="headerMeta"><span>Roxas City, Capiz</span><strong>Restricted QA pilot</strong></div>
      </header>

      <section className="heroPanel">
        <div className="heroCopy">
          <span className="eyebrow">DIGITAL ASSISTANCE FOR LOCAL ACCESS AND NAVIGATION</span>
          <h1>Move around Roxas City <em>with a clearer view.</em></h1>
          <p>A commuter-focused pilot for exploring the city, opening external directions, and testing optional phone features. This release does not provide verified public-transport routes, official fares, or live vehicle information.</p>
        </div>
        <div className="pilotNotice" role="status">
          <span className="noticeDot" aria-hidden="true" />
          <div><strong>Limited client-side pilot</strong><p>Location and camera tools are off until you request them. No trip or device data is saved by RoxasGo.</p></div>
        </div>
      </section>

      <nav className="featureNav" aria-label="RoxasGo pilot features">
        <button className={activeView === "plan" ? "navTab active" : "navTab"} onClick={() => setActiveView("plan")}><span aria-hidden="true">⌖</span> Trip planner</button>
        <button className={activeView === "map" ? "navTab active" : "navTab"} onClick={() => setActiveView("map")}><span aria-hidden="true">◉</span> City map</button>
        <button className={activeView === "tools" ? "navTab active" : "navTab"} onClick={() => setActiveView("tools")}><span aria-hidden="true">▣</span> Device tools</button>
      </nav>

      {activeView === "plan" && (
        <section className="contentGrid">
          <div className="panel primaryPanel">
            <div className="panelHeading"><div><span className="eyebrow">YOUR COMMUTE</span><h2>Where are you headed?</h2></div><span className="panelTag">External directions</span></div>
            <label htmlFor="origin">Starting point</label>
            <input id="origin" list="roxasgo-places" value={origin} onChange={event => setOrigin(event.target.value)} placeholder="Enter a starting point" />
            <label htmlFor="destination">Destination</label>
            <input id="destination" list="roxasgo-places" value={destination} onChange={event => setDestination(event.target.value)} placeholder="Enter a destination" />
            <datalist id="roxasgo-places">{places.map(place => <option key={place} value={place} />)}</datalist>
            <div className="buttonRow">
              <button className="primaryButton" onClick={openExternalDirections} disabled={directionsDisabled}>Open Google Maps directions <span aria-hidden="true">↗</span></button>
              {position && <button className="secondaryButton" onClick={useDeviceAsOrigin}>Use my device location</button>}
            </div>
            <p className="smallNote">Directions are opened by Google Maps, not calculated by RoxasGo. Selecting this action sends the origin and destination to Google. Transport mode, service availability, fare, and travel time have not been independently verified.</p>
            {directionsStatus && <p className="statusText" role="status">{directionsStatus}</p>}
          </div>
          <aside className="panel sidePanel">
            <span className="eyebrow">DATA STATUS</span><h2>Know what this pilot can and cannot confirm.</h2>
            <div className="statusRow"><span>City map</span><strong className="goodText">Available</strong></div>
            <div className="statusRow"><span>External directions</span><strong className="goodText">Available</strong></div>
            <div className="statusRow"><span>Verified transit routes</span><strong className="pendingText">Not available</strong></div>
            <div className="statusRow"><span>Official fare matrix</span><strong className="pendingText">Not available</strong></div>
            <div className="statusRow"><span>Live vehicle tracking</span><strong className="pendingText">Not available</strong></div>
            <p className="smallNote">Do not rely on this pilot as an official route, fare, or emergency-information source.</p>
          </aside>
        </section>
      )}

      {activeView === "map" && (
        <section className="panel mapPanel">
          <div className="panelHeading"><div><span className="eyebrow">ROXAS CITY</span><h2>Explore the city map</h2></div><span className="panelTag">OpenStreetMap</span></div>
          <div className="mapFrame">
            <iframe title="Interactive OpenStreetMap view of Roxas City, Capiz" src={mapUrl} loading="lazy" referrerPolicy="no-referrer" allowFullScreen />
          </div>
          <div className="mapActions">
            <button className="secondaryButton" onClick={() => setActiveView("tools")}>Request device location</button>
            <button className="secondaryButton" onClick={() => setShowPositionOnMap(value => !value)} disabled={!position}>{showPositionOnMap ? "Hide device marker" : "Show device location on map"}</button>
            {position && <button className="textButton" onClick={useDeviceAsOrigin}>Use location as route origin</button>}
          </div>
          <p className="smallNote">Map tiles and place labels are provided by OpenStreetMap. There is no verified transit-line overlay. Your coordinates are sent to OpenStreetMap only after you choose to show the device marker above.</p>
        </section>
      )}

      {activeView === "tools" && (
        <section className="contentGrid">
          <div className="panel primaryPanel">
            <span className="eyebrow">PERMISSION-BASED FEATURES</span><h2>Phone tools</h2>
            <div className="toolBlock">
              <div><h3>⌖ One-time device location</h3><p>Request one location fix from your phone. RoxasGo does not continuously track you or upload coordinates to its own server.</p></div>
              <div className="buttonRow">
                <button className="secondaryButton" onClick={requestLocation} disabled={gettingLocation}>{gettingLocation ? "Requesting location…" : position ? "Refresh location" : "Allow device location"}</button>
                {position && <button className="textButton" onClick={clearLocation}>Clear location</button>}
              </div>
              {position && <div className="locationCard"><strong>Location available on this page</strong><span>Latitude: {position.latitude.toFixed(5)}</span><span>Longitude: {position.longitude.toFixed(5)}</span><span>Reported accuracy: ±{position.accuracy} m</span><button className="textButton" onClick={useDeviceAsOrigin}>Use as trip origin</button><button className="textButton" onClick={() => setActiveView("map")}>Open city map</button></div>}
              {locationStatus && <p className="statusText" role="status">{locationStatus}</p>}
            </div>
            <div className="toolBlock">
              <div><h3>▣ Rear-camera preview</h3><p>Test whether your phone can provide a rear-camera preview. RoxasGo does not take photos, record video, enable audio, or transmit the camera stream.</p></div>
              <video ref={videoRef} className={cameraActive ? "cameraPreview" : "cameraPreview isHidden"} playsInline muted autoPlay aria-label="Live rear-camera preview; not recorded" />
              <div className="buttonRow">{!cameraActive ? <button className="secondaryButton" onClick={openCamera}>Allow camera preview</button> : <button className="secondaryButton" onClick={handleStopCamera}>Stop camera</button>}</div>
              {cameraStatus && <p className="statusText" role="status">{cameraStatus}</p>}
            </div>
          </div>
          <aside className="panel sidePanel">
            <span className="eyebrow">INSTALL ROXASGO</span><h2>Add the pilot to your home screen.</h2>
            <p className="smallNote">Compatible browsers may offer an install prompt. On iPhone or iPad, use the browser share menu and choose Add to Home Screen.</p>
            {installPrompt ? <button className="primaryButton" onClick={installApp}>Install RoxasGo</button> : <div className="installStatus">{installed ? "RoxasGo is installed on this device." : "Use your browser menu to install or add to the home screen, when available."}</div>}
            <div className="statusRow"><span>GPS access</span><strong>Ask only</strong></div>
            <div className="statusRow"><span>Background tracking</span><strong>Disabled</strong></div>
            <div className="statusRow"><span>Camera access</span><strong>Ask only</strong></div>
            <div className="statusRow"><span>Microphone</span><strong>Disabled</strong></div>
          </aside>
        </section>
      )}

      <section className="featureStrip">
        <div><span>01</span><strong>Local-first</strong><p>Focused on Roxas City, Capiz.</p></div>
        <div><span>02</span><strong>Transparent</strong><p>Unverified transport information is not presented as official.</p></div>
        <div><span>03</span><strong>Permission-based</strong><p>Location and camera stay off until you request them.</p></div>
      </section>
      <footer className="siteFooter">
        <div><strong>RoxasGo</strong><span>Digital Assistance for Local Access and Navigation</span></div>
        <div><span>v0.8.0 · Limited client-side pilot · 22 December 2026</span><span>Not for emergency use</span></div>
        <Link href="/privacy">Privacy & device permissions</Link>
      </footer>
    </main>
  );
}
