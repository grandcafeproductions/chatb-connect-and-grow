"use client";
import { useState, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  Crosshair,
} from "lucide-react";
// Fix leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function DeliveryLocationMap({
  center,
  zones,
  onMapClick,
  clickEnabled,
  marker,
  previewZone,
}) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const circlesRef = useRef([]);
  const userMarkerRef = useRef(null);
  const previewCirclesRef = useRef([]);
  const currentLocationMarkerRef = useRef(null);
  const [isLocating, setIsLocating] = useState(false);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView(center, 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    map.on("click", (e) => {
      if (clickEnabled) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    map.off("click");
    map.on("click", (e) => {
      onMapClick(e.latlng.lat, e.latlng.lng);
    });
  }, [onMapClick, clickEnabled]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    circlesRef.current.forEach((c) => c.remove());
    markersRef.current = [];
    circlesRef.current = [];

    zones.forEach((zone) => {
      // Draw all radius ranges as concentric circles
      zone.radiusRanges
        .slice()
        .reverse()
        .forEach((range, i) => {
          const opacity = 0.1 + i * 0.05;
          const circle = L.circle(zone.center, {
            radius: range.maxRadius,
            color: zone.color,
            fillColor: zone.color,
            fillOpacity: opacity,
            weight: 2,
          }).addTo(map);
          circlesRef.current.push(circle);
        });

      const zoneMarker = L.marker(zone.center).addTo(map);
      markersRef.current.push(zoneMarker);
    });
  }, [zones]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }

    if (marker) {
      userMarkerRef.current = L.marker(marker).addTo(map);
    }
  }, [marker]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    previewCirclesRef.current.forEach((c) => c.remove());
    previewCirclesRef.current = [];

    if (previewZone) {
      previewZone.radiusRanges
        .slice()
        .reverse()
        .forEach((range, i) => {
          const opacity = 0.15 + i * 0.05;
          const circle = L.circle(previewZone.center, {
            radius: range.maxRadius,
            color: previewZone.color,
            fillColor: previewZone.color,
            fillOpacity: opacity,
            weight: 2,
            dashArray: "5, 10",
          }).addTo(map);
          previewCirclesRef.current.push(circle);
        });
    }
  }, [previewZone]);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const map = mapInstanceRef.current;
        if (map) {
          map.flyTo([latitude, longitude], 15);

          // Add/update current location marker with blue circle
          if (currentLocationMarkerRef.current) {
            currentLocationMarkerRef.current.remove();
          }

          const locationIcon = L.divIcon({
            html: `<div class="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>`,
            className: "current-location-marker",
            iconSize: [16, 16],
            iconAnchor: [8, 8],
          });

          currentLocationMarkerRef.current = L.marker([latitude, longitude], {
            icon: locationIcon,
          }).addTo(map);
        }
        setIsLocating(false);
      },
      (error) => {
        console.error("Geolocation error:", error);
        alert("Unable to retrieve your location");
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  return (
    <div className="relative h-full w-full">
      <div ref={mapRef} className="h-full w-full" />
      <button
        onClick={handleLocateMe}
        disabled={isLocating}
        className="absolute top-4 right-4 z-[1000] p-2.5 bg-white rounded-lg shadow-md border border-gray-200 hover:bg-gray-50 transition-colors disabled:opacity-50"
        title="Go to my location"
      >
        <Crosshair
          className={`w-5 h-5 text-gray-700 ${isLocating ? "animate-spin" : ""}`}
        />
      </button>
    </div>
  );
}

export default DeliveryLocationMap;