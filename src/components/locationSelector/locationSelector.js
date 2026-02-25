"use client";

import { useCallback, useEffect, useState } from "react";
import { MapPin, X, ChevronDown, Check } from "lucide-react";
import dynamic from "next/dynamic";
import { getZoneLocalShippingApi } from "@/api/shipping/local/localShippingApi";
import { checkDeliveryAvailability } from "@/utils/shipping/localShipping/localShipping";
import { getAddressFromCoordinates } from "@/utils/shipping/geocodeReverse";
import { useCart } from "../businessProfileTemplate/context/v1CartContext";

// Dynamically import MapComponent to avoid SSR issues with Leaflet
const MapComponent = dynamic(
  () => import("@/components/leaflet/deliveryLocationMap/deliveryLocationMap"),
  {
    ssr: false,
    loading: () => (
      <div className="h-64 w-full bg-gray-100 animate-pulse rounded-lg" />
    ),
  },
);

const LocationSelector = ({ accountTypeId }) => {
  const { shippingZones, setShippingZones } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [zones, setZones] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [userDeliveryData, setUserDeliveryData] = useState(null);
  const [deliveryStatus, setDeliveryStatus] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showDeliveryUnavailableToast, setShowDeliveryUnavailableToast] =
    useState(false);

  const handleOpenClose = (value = false) => {
    setIsOpen(value);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMapLocationSelect = async (lat, lng) => {
    setSelectedLocation({ lat, lng });
    const location = { lat, lng };

    const status = checkDeliveryAvailability(location, zones);
    setDeliveryStatus(status);
    if (!status.available && isMobile) {
      setShowDeliveryUnavailableToast(true);
    } else {
      setShowDeliveryUnavailableToast(false);
    }
    // if (!status.available) {
    //   localStorage.removeItem("userDeliveryData");
    //   return setUserDeliveryData(null);
    // }
    try {
      setLoading(true);
      const response = await getAddressFromCoordinates(lat, lng);
      const addressData = { ...response, status };
      setUserDeliveryData(addressData);
      localStorage.setItem("userDeliveryData", JSON.stringify(addressData));
    } catch (error) {
      console.error("Error fetching address data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedData = localStorage.getItem("userDeliveryData");
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        // Only set if we don't already have userDeliveryData
        if (!userDeliveryData) {
          if (zones?.length > 0) {
            const location = {
              lat: parsedData?.latitude,
              lng: parsedData?.longitude,
            };
            const status = checkDeliveryAvailability(location, zones);
            const addressData = { ...parsedData, status };
            setUserDeliveryData(addressData);
          } else {
            setUserDeliveryData(parsedData);
          }

          setSelectedLocation({
            lat: parsedData.latitude,
            lng: parsedData.longitude,
          });
        }
      } catch (error) {
        console.error(
          "Error parsing userDeliveryData from localStorage:",
          error,
        );
      }
    } else if (isMobile && !userDeliveryData) {
      setIsOpen(true);
    }
  }, [isMobile]);

  useEffect(() => {
    if (isOpen && userDeliveryData && zones) {
      const location = {
        lat: userDeliveryData.latitude,
        lng: userDeliveryData.longitude,
      };
      const status = checkDeliveryAvailability(location, zones);
      setDeliveryStatus(status);
    }
  }, [isOpen, userDeliveryData, zones]);

  const getLocalShippingZones = useCallback(async () => {
    if (!accountTypeId) return;
    if (shippingZones && shippingZones?.length > 0) {
      if (shippingZones?.[0]?.accountTypeId === accountTypeId) {
        setZones(shippingZones);
        return;
      }
    }
    try {
      const response = await getZoneLocalShippingApi({
        accountTypeId: accountTypeId,
      });
      if (!response) return;
      setZones(response?.data || []);
      setShippingZones(response?.data || []);
    } catch (error) {
      console.error("Error fetching local shipping zones:", error);
    }
  }, [accountTypeId]);

  useEffect(() => {
    if (accountTypeId) {
      getLocalShippingZones();
    }
  }, [getLocalShippingZones]);
  if (zones.length === 0) {
    return null;
  }

  return isMobile ? (
    <>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="p-2 rounded-full hover:bg-gray-100 transition-colors"
      >
        <MapPin
          className={`${userDeliveryData?.status?.available ? "text-green-600" : userDeliveryData && !userDeliveryData?.status?.available ? "text-red-600" : "h-5 w-5 text-gray-700"}`}
        />
      </button>
      {showDeliveryUnavailableToast && !isOpen && (
        <div className="fixed top-4 left-2 right-2 z-[9999] animate-slide-down">
          <div className="bg-red-50 border border-red-200 rounded-xl shadow-lg p-4 max-w-sm mx-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                  <X className="w-4 h-4 text-red-600" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800">
                  Delivery Unavailable
                </p>
                <p className="text-sm text-red-600 mt-1">
                  Sorry, we don't deliver to this area yet. Try selecting a
                  different location on the map.
                </p>
              </div>
              <button
                onClick={() => setShowDeliveryUnavailableToast(false)}
                className="flex-shrink-0 text-red-500 hover:text-red-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm animate-fade-in"
            onClick={() => handleOpenClose(false)}
          />

          {/* Bottom Sheet */}
          <div className="fixed left-0 right-0 bottom-0 z-50 h-[85vh] max-h-[90vh] flex flex-col">
            {/* Drag Handle */}
            <div className="flex justify-center pt-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Sheet Content */}
            <div className="flex-1 bg-white rounded-t-3xl shadow-2xl overflow-hidden animate-slide-up z-0">
              {/* Header */}
              <div className="p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <MapPin className="w-5 h-5 text-blue-600" />
                    </div>
                    <h2 className="text-lg font-bold text-gray-900">
                      Select Location
                    </h2>
                  </div>
                  <button
                    onClick={() => handleOpenClose(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                {/* Current Location Display */}
                {deliveryStatus && (
                  <div className="ml-12">
                    <div className="flex items-start gap-2">
                      <div className="flex-1">
                        <p className="text-sm text-gray-700 leading-tight">
                          {loading
                            ? "Loading..."
                            : userDeliveryData?.fullAddress}
                        </p>
                        {deliveryStatus && (
                          <div
                            className={`inline-flex items-center gap-1.5 mt-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                              deliveryStatus?.available
                                ? deliveryStatus?.isFreeDelivery
                                  ? "bg-green-100 text-green-700"
                                  : "bg-blue-100 text-blue-700"
                                : deliveryStatus?.weightExceeded
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-red-100 text-red-700"
                            }`}
                          >
                            {deliveryStatus?.available
                              ? deliveryStatus?.isFreeDelivery
                                ? "🎉 Free Delivery"
                                : "✓ Available"
                              : deliveryStatus?.weightExceeded
                                ? "⚠️ Weight Limit"
                                : "✗ Not Available"}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Map Section - Takes most space */}
              <div className="relative z-0 flex-1">
                <div className="h-[900px] inset-0 z-0">
                  <MapComponent
                    center={
                      userDeliveryData?.latitude && userDeliveryData?.longitude
                        ? [
                            userDeliveryData.latitude,
                            userDeliveryData.longitude,
                          ]
                        : zones?.[0]?.center || [10.1632, 76.6413]
                    }
                    zones={zones || []}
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
              {/* Action Buttons */}
              <div className="sticky left-0 right-0 bottom-0 z-50 p-4 border-t border-gray-100 bg-white">
                <button
                  onClick={() => {
                    if (selectedLocation) {
                      handleOpenClose(false);
                    }
                  }}
                  disabled={!selectedLocation}
                  className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 ${
                    selectedLocation
                      ? "bg-blue-600 hover:bg-blue-700 active:scale-[0.98]"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                >
                  <Check className="w-5 h-5" />
                  {selectedLocation ? "Confirm Location" : "Select on Map"}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  ) : (
    <>
      {/* Location Trigger Button */}
      <div className="hidden md:block w-44 h-12 relative">
        <button
          onClick={() => handleOpenClose(true)}
          className="w-full h-full px-2 py-3 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200 flex items-center justify-between group"
        >
          <div className="flex items-center gap-2">
            <div className="relative">
              <MapPin className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-left">
              {userDeliveryData?.status && (
                <div
                  className={`text-[10px] ${userDeliveryData?.status?.available ? "text-green-500" : "text-red-400"} font-medium`}
                >
                  {userDeliveryData?.status?.available
                    ? "Delivery Available"
                    : "Delivery Not Available"}
                </div>
              )}
              <div className="text-xs font-semibold text-gray-900 truncate max-w-[100px]">
                {userDeliveryData?.city ||
                  userDeliveryData?.fullAddress ||
                  "Select Location"}
              </div>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
        </button>
      </div>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => handleOpenClose(false)}
          />

          {/* Modal */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white rounded-xl shadow-2xl w-[90vw] min-w-[500px] max-w-md overflow-hidden animate-modal-appear">
              {/* Modal Header */}
              <div className="px-6 pt-6 pb-2 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-start gap-3 w-full">
                    <div className="p-2 bg-blue-100 rounded-lg shrink-0">
                      <MapPin className="w-6 h-6 text-blue-600" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <h3 className="text-lg font-bold text-gray-900">
                          Select Location
                        </h3>
                        <button
                          onClick={() => handleOpenClose(false)}
                          className="p-1 hover:bg-gray-100 rounded-lg transition-colors ml-2 shrink-0"
                        >
                          <X className="w-5 h-5 text-gray-500" />
                        </button>
                      </div>

                      {/* Delivery Status Section */}
                      {deliveryStatus && (
                        <div className="space-y-2">
                          {/* Address */}
                          <p className="text-gray-700 text-sm leading-tight break-words">
                            {loading
                              ? "Loading..."
                              : userDeliveryData?.fullAddress || ""}
                          </p>

                          {/* Status Message */}
                          <div className="flex items-center gap-2">
                            <div
                              className={`font-semibold text-sm ${
                                deliveryStatus?.available
                                  ? "text-green-600"
                                  : deliveryStatus?.weightExceeded
                                    ? "text-amber-600"
                                    : "text-red-600"
                              }`}
                            >
                              {deliveryStatus?.available
                                ? deliveryStatus?.isFreeDelivery
                                  ? "🎉 Free Delivery Available"
                                  : "✓ Delivery Available"
                                : deliveryStatus?.weightExceeded
                                  ? "⚠️ Weight Limit Exceeded"
                                  : "✗ Delivery Not Available"}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Section */}
              <div className="h-[300px] border border-border overflow-hidden">
                <MapComponent
                  center={
                    userDeliveryData?.latitude && userDeliveryData?.longitude
                      ? [
                          userDeliveryData?.latitude,
                          userDeliveryData?.longitude,
                        ]
                      : zones?.[0]?.center || [10.1632, 76.6413]
                  }
                  zones={zones || []}
                  onMapClick={handleMapLocationSelect}
                  clickEnabled={true}
                  marker={
                    selectedLocation
                      ? [selectedLocation?.lat, selectedLocation?.lng]
                      : null
                  }
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LocationSelector;
