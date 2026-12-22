const ROXAS_CITY_CENTER = {latitude:11.5853, longitude:122.7511};

export function isValidCoordinates(position) {
  return Boolean(position && Number.isFinite(position.latitude) &&
    Number.isFinite(position.longitude) && position.latitude >= -90 &&
    position.latitude <= 90 && position.longitude >= -180 && position.longitude <= 180);
}

export function buildOpenStreetMapEmbedUrl(position = null) {
  const point = isValidCoordinates(position) ? position : ROXAS_CITY_CENTER;
  const lat = point.latitude;
  const lng = point.longitude;
  const latOffset = 0.015;
  const lngOffset = 0.018;
  const params = new URLSearchParams({
    bbox: [(lng - lngOffset).toFixed(5),(lat - latOffset).toFixed(5),
      (lng + lngOffset).toFixed(5),(lat + latOffset).toFixed(5)].join(","),
    layer: "mapnik"
  });
  if (isValidCoordinates(position)) params.set("marker", lat + "," + lng);
  return "https://www.openstreetmap.org/export/embed.html?" + params.toString();
}

export function buildGoogleMapsDirectionsUrl(origin, destination) {
  const from = typeof origin === "string" ? origin.trim() : "";
  const to = typeof destination === "string" ? destination.trim() : "";
  if (!from || !to) throw new Error("Origin and destination are required.");
  const url = new URL("https://www.google.com/maps/dir/");
  url.searchParams.set("api", "1");
  url.searchParams.set("origin", from);
  url.searchParams.set("destination", to);
  return url.toString();
}
