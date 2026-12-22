import assert from "node:assert/strict";
import test from "node:test";
import {buildGoogleMapsDirectionsUrl,buildOpenStreetMapEmbedUrl,isValidCoordinates} from "../lib/pilot-location.mjs";

test("valid latitude and longitude are accepted", () => {
  assert.equal(isValidCoordinates({latitude:11.5853,longitude:122.7511}), true);
});

test("invalid and out-of-range coordinates are rejected", () => {
  assert.equal(isValidCoordinates(null), false);
  assert.equal(isValidCoordinates({latitude:91,longitude:122}), false);
  assert.equal(isValidCoordinates({latitude:11,longitude:-181}), false);
  assert.equal(isValidCoordinates({latitude:NaN,longitude:122}), false);
});

test("city map starts centered on Roxas City without a device marker", () => {
  const url = new URL(buildOpenStreetMapEmbedUrl());
  assert.equal(url.origin, "https://www.openstreetmap.org");
  assert.equal(url.pathname, "/export/embed.html");
  assert.match(url.searchParams.get("bbox"), /122\./);
  assert.equal(url.searchParams.has("marker"), false);
});

test("device marker appears only when valid coordinates are provided", () => {
  const url = new URL(buildOpenStreetMapEmbedUrl({latitude:11.6,longitude:122.7}));
  assert.equal(url.searchParams.get("marker"), "11.6,122.7");
  assert.equal(url.searchParams.get("layer"), "mapnik");
});

test("Google Maps directions encodes origin and destination", () => {
  const url = new URL(buildGoogleMapsDirectionsUrl("11.5853,122.7511","SM City Roxas"));
  assert.equal(url.origin, "https://www.google.com");
  assert.equal(url.pathname, "/maps/dir/");
  assert.equal(url.searchParams.get("api"), "1");
  assert.equal(url.searchParams.get("origin"), "11.5853,122.7511");
  assert.equal(url.searchParams.get("destination"), "SM City Roxas");
});

test("Google Maps directions rejects empty endpoints", () => {
  assert.throws(() => buildGoogleMapsDirectionsUrl("", "Roxas City Plaza"), /required/);
  assert.throws(() => buildGoogleMapsDirectionsUrl("Roxas City Plaza", " "), /required/);
});
