import { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { CheckCircle2, Loader2, MapPin, Navigation, X, XCircle } from "lucide-react";
import { getZoneLocalShippingApi } from "@/api/shipping/local/localShippingApi";
import { getAddressFromCoordinates } from "@/utils/shipping/geocodeReverse";
import {
  checkDeliveryAvailability,
  generateZoneColor,
} from "@/utils/shipping/localShipping/localShipping";
import { useLocation } from "../context/LocationContext";

const MapComponent = dynamic(
  () => import("@/components/leaflet/deliveryLocationMap/deliveryLocationMap"),
  {
    ssr: false,
    loading: () => (
      <div className="h-72 w-full animate-pulse rounded-xl bg-muted" />
    ),
  },
);

const LocationSelector = ({ accountTypeId, primaryColor = "#f34a16" }) => {
  const { isLocationModalOpen, setLocationModalOpen, setLocation, location } =
    useLocation();
  const [zones, setZones] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [userDeliveryData, setUserDeliveryData] = useState(null);
  const [deliveryStatus, setDeliveryStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const coloredZones = useMemo(
    () =>
      (zones || []).map((zone, index) => ({
        ...zone,
        color: zone?.color || generateZoneColor(index),
      })),
    [zones],
  );

  const handleClose = () => {
    setLocationModalOpen(false);
  };

  const loadShippingZones = useCallback(async () => {
    if (!accountTypeId) return;

    try {
      const response = await getZoneLocalShippingApi({ accountTypeId });
      setZones(response?.data || []);
    } catch (error) {
      console.error("Error fetching local shipping zones:", error);
    }
  }, [accountTypeId]);

  useEffect(() => {
    if (isLocationModalOpen) {
      loadShippingZones();
    }
  }, [isLocationModalOpen, loadShippingZones]);

  useEffect(() => {
    if (!isLocationModalOpen || !location) return;

    const existingLocation = {
      lat: location?.lat || location?.latitude,
      lng: location?.lng || location?.longitude,
    };

    if (!existingLocation.lat || !existingLocation.lng) return;

    setSelectedLocation(existingLocation);
    setUserDeliveryData((prev) =>
      prev || {
        ...location,
        fullAddress:
          location?.fullAddress || location?.address || "Selected location",
        latitude: existingLocation.lat,
        longitude: existingLocation.lng,
      },
    );
  }, [isLocationModalOpen, location]);

  useEffect(() => {
    if (!selectedLocation || coloredZones.length === 0) return;

    const status = checkDeliveryAvailability(selectedLocation, coloredZones);
    setDeliveryStatus(status);
  }, [selectedLocation, coloredZones]);

  const handleMapLocationSelect = useCallback(
    async (lat, lng) => {
      const nextLocation = { lat, lng };
      setSelectedLocation(nextLocation);
      setLoading(true);

      try {
        const status = checkDeliveryAvailability(nextLocation, coloredZones);
        setDeliveryStatus(status);

        const response = await getAddressFromCoordinates(lat, lng);
        setUserDeliveryData({
          ...response,
          latitude: lat,
          longitude: lng,
          status,
        });
      } catch (error) {
        console.error("Error fetching delivery location details:", error);
      } finally {
        setLoading(false);
      }
    },
    [coloredZones],
  );

  const handleDetectLocation = () => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        handleMapLocationSelect(
          position.coords.latitude,
          position.coords.longitude,
        );
      },
      (error) => {
        console.error("Unable to retrieve current location:", error);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const handleConfirm = () => {
    if (!selectedLocation || !userDeliveryData || !deliveryStatus?.available) {
      return;
    }

    setLocation({
      ...userDeliveryData,
      address:
        userDeliveryData?.fullAddress ||
        userDeliveryData?.address ||
        userDeliveryData?.city ||
        "Selected location",
      lat: selectedLocation.lat,
      lng: selectedLocation.lng,
      latitude: selectedLocation.lat,
      longitude: selectedLocation.lng,
      status: deliveryStatus,
      isDeliverable: deliveryStatus.available,
    });
    setLocationModalOpen(false);
  };

  if (!isLocationModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-card shadow-2xl max-h-[90vh]">
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="flex items-center gap-2 text-lg font-display font-bold">
            <MapPin className="h-5 w-5" style={{ color: primaryColor }} />
            Select Delivery Location
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full p-1 hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-4">
          <button
            type="button"
            onClick={handleDetectLocation}
            disabled={loading}
            style={{
              borderColor: primaryColor,
              backgroundColor: `${primaryColor}0d`,
            }}
            className="flex w-full items-center gap-3 rounded-lg border-2 p-3 text-left transition-all hover:opacity-90 disabled:opacity-60"
          >
            {loading ? (
              <Loader2
                className="h-5 w-5 animate-spin"
                style={{ color: primaryColor }}
              />
            ) : (
              <Navigation className="h-5 w-5" style={{ color: primaryColor }} />
            )}
            <div>
              <p className="text-sm font-semibold" style={{ color: primaryColor }}>
                Use Current Location
              </p>
              <p className="text-xs text-muted-foreground">
                Or tap anywhere on the map to check delivery availability
              </p>
            </div>
          </button>

          <div className="overflow-hidden rounded-xl border border-border">
            <div className="h-72 w-full">
              <MapComponent
                center={
                  selectedLocation
                    ? [selectedLocation.lat, selectedLocation.lng]
                    : userDeliveryData?.latitude && userDeliveryData?.longitude
                      ? [userDeliveryData.latitude, userDeliveryData.longitude]
                      : coloredZones?.[0]?.center || [10.1632, 76.6413]
                }
                zones={coloredZones}
                onMapClick={handleMapLocationSelect}
                clickEnabled={true}
                marker={
                  selectedLocation
                    ? [selectedLocation.lat, selectedLocation.lng]
                    : null
                }
              />
            </div>
          </div>

          {(loading || userDeliveryData?.fullAddress || deliveryStatus) && (
            <div className="space-y-3 rounded-xl border border-border bg-background p-4">
              {loading ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    style={{ color: primaryColor }}
                  />
                  <span>Checking delivery availability...</span>
                </div>
              ) : null}

              {userDeliveryData?.fullAddress ? (
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Selected Address
                  </p>
                  <p className="mt-1 text-sm text-foreground">
                    {userDeliveryData.fullAddress}
                  </p>
                </div>
              ) : null}

              {deliveryStatus ? (
                <div
                  className={`flex items-start gap-2 rounded-lg p-3 text-sm ${
                    deliveryStatus.available
                      ? "bg-green-50 text-green-700"
                      : deliveryStatus.weightExceeded
                        ? "bg-amber-50 text-amber-700"
                        : "bg-red-50 text-red-700"
                  }`}
                >
                  {deliveryStatus.available ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5" />
                  )}
                  <div>
                    <p className="font-semibold">
                      {deliveryStatus.available
                        ? deliveryStatus.isFreeDelivery
                          ? "Free delivery available"
                          : "Delivery available"
                        : deliveryStatus.weightExceeded
                          ? "Weight limit exceeded"
                          : "Not in delivery zone"}
                    </p>
                    <p className="mt-1 text-xs opacity-80">
                      {deliveryStatus.available
                        ? `Delivery charge: ${
                            deliveryStatus.isFreeDelivery
                              ? "FREE"
                              : `Rs. ${deliveryStatus.charge}`
                          }`
                        : "Try another point within the highlighted delivery area."}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          )}

          <button
            type="button"
            onClick={handleConfirm}
            disabled={!deliveryStatus?.available}
            style={{ backgroundColor: primaryColor }}
            className="w-full rounded-lg py-3 font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Confirm & Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationSelector;
