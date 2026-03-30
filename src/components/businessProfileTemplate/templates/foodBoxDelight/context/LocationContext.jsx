import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
const LocationContext = createContext(null);

export const useLocation = () => {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocation must be used within LocationProvider");
  return ctx;
};

// Simulated delivery zones (within ~10km radius)
const DELIVERY_CENTER = { lat: 12.9716, lng: 77.5946 }; // Bangalore center
const MAX_DELIVERY_KM = 15;

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function checkDeliverable(lat, lng) {
  return haversineKm(lat, lng, DELIVERY_CENTER.lat, DELIVERY_CENTER.lng) <= MAX_DELIVERY_KM;
}

export const LocationProvider = ({ children }) => {
  const [location, setLoc] = useState(null);
  const [isLocationModalOpen, setLocationModalOpen] = useState(false);

  useEffect(() => {
    const storedData = localStorage.getItem("userDeliveryData");
    if (!storedData) return;

    try {
      const parsedData = JSON.parse(storedData);
      setLoc({
        ...parsedData,
        address:
          parsedData?.address ||
          parsedData?.fullAddress ||
          parsedData?.city ||
          "Selected location",
        lat: parsedData?.lat || parsedData?.latitude || null,
        lng: parsedData?.lng || parsedData?.longitude || null,
      });
    } catch (error) {
      console.error("Error parsing stored FoodBox location:", error);
    }
  }, []);

  const setLocation = useCallback((loc) => {
    const normalizedLocation = {
      ...loc,
      address:
        loc?.address || loc?.fullAddress || loc?.city || "Selected location",
      lat: loc?.lat || loc?.latitude || null,
      lng: loc?.lng || loc?.longitude || null,
    };

    setLoc(normalizedLocation);
    localStorage.setItem(
      "userDeliveryData",
      JSON.stringify({
        ...normalizedLocation,
        latitude:
          normalizedLocation?.latitude || normalizedLocation?.lat || null,
        longitude:
          normalizedLocation?.longitude || normalizedLocation?.lng || null,
      }),
    );
  }, []);

  const clearLocation = useCallback(() => {
    setLoc(null);
    localStorage.removeItem("userDeliveryData");
  }, []);

  const requireLocation = useCallback(() => {
    if (!location) {
      setLocationModalOpen(true);
      return false;
    }
    return true;
  }, [location]);

  return (
    <LocationContext.Provider value={{ location, isLocationModalOpen, setLocationModalOpen, setLocation, clearLocation, requireLocation }}>
      {children}
    </LocationContext.Provider>
  );
};
