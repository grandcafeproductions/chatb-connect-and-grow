import { useState } from "react";
import { X, MapPin, Navigation, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { useLocation, checkDeliverable } from "../context/LocationContext";
// import { toast } from "sonner";

const LocationSelector = ({
  primaryColor = "#f34a16",
}) => {
  const { isLocationModalOpen, setLocationModalOpen, setLocation } = useLocation();
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("idle");
  const [detectedCoords, setDetectedCoords] = useState(null);

  if (!isLocationModalOpen) return null;

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      // toast.error("Geolocation is not supported by your browser");
      return;
    }
    setStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setDetectedCoords({ lat: latitude, lng: longitude });
        const deliverable = checkDeliverable(latitude, longitude);
        setStatus(deliverable ? "deliverable" : "not-deliverable");
        setAddress(`Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);
      },
      () => {
        // toast.error("Unable to retrieve your location. Please allow location access.");
        setStatus("idle");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleManualCheck = () => {
    if (!address.trim()) return;
    setStatus("loading");
    // Simulate geocoding - for demo, randomly assign deliverable based on address length
    setTimeout(() => {
      // Demo: all manual addresses within delivery zone
      const lat = 12.9716 + (Math.random() - 0.5) * 0.05;
      const lng = 77.5946 + (Math.random() - 0.5) * 0.05;
      setDetectedCoords({ lat, lng });
      const deliverable = checkDeliverable(lat, lng);
      setStatus(deliverable ? "deliverable" : "not-deliverable");
    }, 1200);
  };

  const handleConfirm = () => {
    if (status === "deliverable" && detectedCoords) {
      setLocation({
        address: address,
        lat: detectedCoords.lat,
        lng: detectedCoords.lng,
        isDeliverable: true,
      });
      setLocationModalOpen(false);
      setStatus("idle");
      setAddress("");
      setDetectedCoords(null);
      // toast.success("Delivery location confirmed! 📍");
    }
  };

  const handleClose = () => {
    setLocationModalOpen(false);
    setStatus("idle");
    setAddress("");
    setDetectedCoords(null);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative w-full max-w-md rounded-2xl bg-card shadow-2xl animate-slide-in max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="flex items-center gap-2 text-lg font-display font-bold">
            <MapPin className="h-5 w-5" style={{ color: primaryColor }} />
            Select Delivery Location
          </h2>
          <button type="button" onClick={handleClose} className="rounded-full p-1 hover:bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Detect location button */}
          <button
            type="button"
            onClick={handleDetectLocation}
            disabled={status === "loading"}
            style={{
              borderColor: primaryColor,
              backgroundColor: `${primaryColor}0d`,
            }}
            className="flex w-full items-center gap-3 rounded-lg border-2 p-3 text-left transition-all hover:opacity-90"
          >
            {status === "loading" ? (
              <Loader2 className="h-5 w-5 animate-spin" style={{ color: primaryColor }} />
            ) : (
              <Navigation className="h-5 w-5" style={{ color: primaryColor }} />
            )}
            <div>
              <p className="text-sm font-semibold" style={{ color: primaryColor }}>Use Current Location</p>
              <p className="text-xs text-muted-foreground">Allow GPS to detect your location</p>
            </div>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Manual address input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Enter your address</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. 123 MG Road, Bangalore"
                value={address}
                onChange={e => { setAddress(e.target.value); setStatus("idle"); }}
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none"
              />
              <button
                type="button"
                onClick={handleManualCheck}
                disabled={!address.trim() || status === "loading"}
                style={{ backgroundColor: primaryColor }}
                className="rounded-lg px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-50"
              >
                Check
              </button>
            </div>
          </div>

          {/* Map placeholder */}
          {detectedCoords && (
            <div className="relative rounded-lg overflow-hidden border border-border bg-muted h-40 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="mx-auto h-8 w-8" style={{ color: primaryColor }} />
                <p className="text-xs text-muted-foreground mt-1">
                  {detectedCoords.lat.toFixed(4)}, {detectedCoords.lng.toFixed(4)}
                </p>
              </div>
            </div>
          )}

          {/* Status display */}
          {status === "loading" && (
            <div className="flex items-center gap-2 rounded-lg bg-muted p-3 text-sm">
              <Loader2 className="h-4 w-4 animate-spin" style={{ color: primaryColor }} />
              <span className="text-muted-foreground">Checking delivery availability...</span>
            </div>
          )}

          {status === "deliverable" && (
            <div className="flex items-center gap-2 rounded-lg bg-success/10 p-3 text-sm">
              <CheckCircle2 className="h-5 w-5 text-success" />
              <div>
                <p className="font-semibold text-success">Delivery available! 🎉</p>
                <p className="text-xs text-muted-foreground">We deliver to this location. Estimated time: 25-40 mins.</p>
              </div>
            </div>
          )}

          {status === "not-deliverable" && (
            <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm">
              <XCircle className="h-5 w-5 text-destructive" />
              <div>
                <p className="font-semibold text-destructive">Not in delivery zone</p>
                <p className="text-xs text-muted-foreground">Sorry, we don't deliver to this location yet. Try a different address.</p>
              </div>
            </div>
          )}

          {/* Confirm button */}
          {status === "deliverable" && (
            <button
              type="button"
              onClick={handleConfirm}
              style={{ backgroundColor: primaryColor }}
              className="w-full rounded-lg py-3 font-semibold text-primary-foreground transition-all hover:opacity-90"
            >
              Confirm & Continue
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LocationSelector;
