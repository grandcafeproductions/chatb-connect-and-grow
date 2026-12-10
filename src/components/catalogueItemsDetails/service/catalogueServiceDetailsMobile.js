"use client";

import { useState, useCallback, useMemo, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Clock,
  Check,
  ArrowLeft,
  ChevronUp,
  ChevronDown,
  Share,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { formatToINR } from "@/utils/price/priceUtil";
import { useSearchParams } from "next/navigation";
import { CustomPackageModal } from "./customPackageModal";
import { MediaModal } from "../MediaModal/MediaModal";
import { RelatedServicesList } from "./relatedServicesList";

export default function CatalogueServiceDetailsMobile({
  slug,
  initialPackageData = null,
  initialVariants = [],
  relatedServices = [],
  baseUrl = "",
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const packageData = initialPackageData;
  const variants = initialVariants;
  const duration = 1;
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [selectedDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    return tomorrow;
  });
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const inclusionsRef = useRef(null);

  const enhancedVariants = useMemo(() => {
    return variants.map((variant) => {
      const originalPackage = variant?.originalPackage;
      return {
        ...variant,
        max_adults: variant?.max_adults || 10,
        max_children: variant?.max_children || 5,
        inclusions: variant?.inclusions || [],
        discount: originalPackage?.discountPercentage || 0,
        pricePerPerson: false,
        originalPackage: originalPackage || null,
      };
    });
  }, [variants]);

  const selectedVariant =
    enhancedVariants[selectedVariantIndex] || enhancedVariants[0];

  const currentInclusions = useMemo(() => {
    return selectedVariant?.inclusions || packageData?.inclusions || [];
  }, [selectedVariant, packageData?.inclusions]);

  const images = useMemo(() => {
    if (packageData?.images && packageData?.images.length > 0) {
      return packageData.images.map((img) => img);
    }
    return packageData?.image_url ? [packageData.image_url] : [];
  }, [packageData?.images, packageData?.image_url]);

  const media = useMemo(() => {
    return images.map((src) => ({ type: "image", src }));
  }, [images]);

  const openMediaModal = () => {
    if (images.length > 0) {
      setIsMediaModalOpen(true);
    }
  };

  const closeMediaModal = () => {
    setIsMediaModalOpen(false);
  };

  const calculateTotalPrice = useCallback(
    (variant, passengerCount, durationDays = 1) => {
      const basePrice = variant?.price || packageData?.price || 0;
      const discountPercentage = variant?.discount || 0;
      const discountAmount = basePrice * (discountPercentage / 100);
      const discountedPricePerDay = basePrice - discountAmount;

      let total = 0;

      if (variant?.pricePerPerson) {
        total = discountedPricePerDay * passengerCount;
      } else {
        total = discountedPricePerDay;
      }

      return Math.round(total * 100) / 100;
    },
    [packageData?.price]
  );

  const passengerCount = useMemo(() => adults + children, [adults, children]);

  const totalPrice = useMemo(
    () => calculateTotalPrice(selectedVariant, passengerCount, duration),
    [calculateTotalPrice, selectedVariant, passengerCount, duration]
  );

  const calculateTotalPriceWithoutDiscount = useCallback(
    (variant, passengerCount, durationDays = 1) => {
      const basePrice = variant?.price || packageData?.price || 0;

      if (variant?.pricePerPerson) {
        return basePrice * passengerCount * durationDays;
      }
      return basePrice * durationDays;
    },
    [packageData?.price]
  );

  const handleCustomPackage = () => {
    setCustomModalOpen(true);
  };

  const handleContactClick = async () => {
    try {
      const selectedVariantData = selectedVariant;

      const totalPrice = calculateTotalPrice(
        selectedVariantData,
        passengerCount,
        duration
      );

      const totalPriceWithoutDiscount = calculateTotalPriceWithoutDiscount(
        selectedVariantData,
        passengerCount,
        duration
      );

      const chatEnquiryData = {
        _id: packageData?._id || packageData?.id,
        name: selectedVariantData?.title || selectedVariantData?.name || packageData?.title,
        priceVisible: packageData?.priceVisible,
        price: formatToINR(totalPrice),
        basePrice: selectedVariantData?.price || packageData?.price || 0,
        passengerCount: passengerCount,
        description: packageData?.description,
        images: packageData?.images || [],
        category:
          packageData?.category?.name ||
          packageData?.categoryId?.name ||
          "Package",
        duration: `${duration} `,
        duration_days: duration,
        discount: selectedVariantData.discount || 0,
        deliveryType: packageData?.deliveryType || "Both",
        location: packageData?.location,
        selectedDate: selectedDate ? format(selectedDate, "yyyy-MM-dd") : "",
        totalPriceWithoutDiscount: formatToINR(totalPriceWithoutDiscount),
        priceDetails: {
          pricePerPerson: selectedVariantData.pricePerPerson || false,
          basePrice: selectedVariantData.price,
          discountPercentage: selectedVariantData.discount,
          totalNights: duration,
          adults: adults,
          children: children,
          totalPersons: passengerCount,
        },
        variant: {
          name: selectedVariantData.name,
          inclusions: selectedVariantData.inclusions || [],
          duration_days: duration,
          price: selectedVariantData.price,
          discountPercentage: selectedVariantData.discount,
          max_adults: selectedVariantData.max_adults,
          max_children: selectedVariantData.max_children,
          originalPackage: selectedVariantData.originalPackage,
        },
      };

      localStorage.setItem(
        "webProductDetailsRequest",
        JSON.stringify(chatEnquiryData)
      );

      const params = new URLSearchParams(searchParams?.toString() || "");
      params.set("source", "travelEnquiryRequest");

      const newUrl = `${baseUrl}/chat?${params.toString()}`;
      router.push(newUrl);
    } catch (error) {
      console.error("Error handling contact click:", error);
    }
  };

  const handleVariantSelect = (index) => {
    setSelectedVariantIndex(index);
    setTimeout(() => {
      if (inclusionsRef.current) {
        inclusionsRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }, 10);
  };

  const description =
    packageData?.full_description || packageData?.description || "";
  const shouldShowToggle = description.length > 150;

  const handleShare = async () => {
    // Get the current URL safely
    const currentUrl =
      typeof window !== "undefined" ? window.location.href : "";

    const shareData = {
      title:
        typeof document !== "undefined" ? document.title : "Check this out",
      text: "Check out this page!",
      url: currentUrl,
    };

    try {
      // Mobile: Use Web Share API if available
      if (navigator.share) {
        await navigator.share(shareData);
      }
      // Desktop: Copy to clipboard
      else {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(currentUrl);
          } else {
            // Fallback for older browsers
            const textArea = document.createElement("textarea");
            textArea.value = currentUrl;
            textArea.style.position = "fixed";
            textArea.style.left = "-9999px";
            textArea.style.top = "0";
            textArea.setAttribute("readonly", "");
            document.body.appendChild(textArea);
            textArea.select();
            textArea.setSelectionRange(0, 99999); // For mobile

            const successful = document.execCommand("copy");
            document.body.removeChild(textArea);
          }
        } catch (clipboardError) {
          console.error("Clipboard error:", clipboardError);
        }
      }
    } catch (error) {
      // Don't show error if user cancelled the share
      if (error.name !== "AbortError") {
        console.error("Error sharing:", error);

        // Fallback to clipboard
        try {
          if (navigator.clipboard) {
            await navigator.clipboard.writeText(currentUrl);
          }
        } catch (fallbackError) {
          console.error("Fallback failed:", fallbackError);
        }
      }
    }
  };

  const [selectedImage, setSelectedImage] = useState(0);

  // Image swipe
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches.clientX;
  };
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches.clientX;
  };
  const handleTouchEnd = () => {
    if (Math.abs(touchEndX.current - touchStartX.current) < 50) return;
    if (touchEndX.current < touchStartX.current) {
      setSelectedImage((prev) =>
        productImages.length ? (prev + 1) % productImages.length : 0
      );
    } else if (touchEndX.current > touchStartX.current) {
      setSelectedImage((prev) =>
        productImages.length
          ? prev === 0
            ? productImages.length - 1
            : prev - 1
          : 0
      );
    }
  };
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Header */}
      <div className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => router.push(`${baseUrl}/`)}
            className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ArrowLeft className="h-6 w-6 text-slate-800" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900 truncate">
            Details
          </h1>
        </div>
        <div>
          <button
            onClick={handleShare}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Share className="h-5 w-5 text-gray-700" />
          </button>
        </div>
      </div>

      <div className="flex-grow w-full">
        <div
          className="relative overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {media.length > 0 ? (
            <>
              {/* Main media container */}
              <div className="relative bg-gray-100 overflow-hidden">
                <div
                  className="flex transition-transform duration-300 ease-out"
                  style={{ transform: `translateX(-${selectedImage * 100}%)` }}
                >
                  {media.map((m, index) => (
                    <div
                      key={index}
                      className="w-full flex-shrink-0 aspect-video"
                    >
                      {m.type === "image" ? (
                        <img
                          src={m.src}
                          alt={`image ${index + 1}`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                          onClick={openMediaModal}
                        />
                      ) : (
                        <div className="relative w-full h-full bg-black">
                          <video
                            src={m.src}
                            className="w-full h-full object-contain"
                            controls
                            playsInline
                            preload="metadata"
                            poster={imagesArray?.[0] || undefined}
                            onClick={openMediaModal}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Image counter */}
                {media.length > 1 && (
                  <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                    {selectedImage + 1} / {media.length}
                  </div>
                )}
              </div>

              {/* Thumbnails - Improved for mobile */}
              {media.length > 1 && (
                <div className="px-4 pt-3 pb-4">
                  <div className="flex gap-2 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
                    {media.map((m, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 snap-start ${
                          selectedImage === index
                            ? "border-blue-600 ring-2 ring-blue-600/20"
                            : "border-gray-300"
                        }`}
                        aria-label={`View ${m.type} ${index + 1}`}
                      >
                        {m.type === "image" ? (
                          <img
                            src={m.src}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full bg-black/90 flex items-center justify-center">
                            <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                              <span className="text-black text-sm font-bold ml-0.5">
                                ▶
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Selected indicator */}
                        {selectedImage === index && (
                          <div className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full"></div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="aspect-square bg-gray-100 flex flex-col items-center justify-center gap-2">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400 text-2xl">📷</span>
              </div>
              <span className="text-gray-500 text-sm font-medium">
                No Media Available
              </span>
            </div>
          )}
        </div>

        {/* Title */}
        <h1 className="px-4 text-2xl font-bold text-slate-900 leading-tight mb-2">
          {packageData?.title}
        </h1>

        {/* Location and Duration */}
        <div className="px-4 flex flex-col gap-2 mb-4">
          {packageData?.location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-slate-500" />
              <span className="text-slate-600">{packageData?.location}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-slate-500" />
            <span className="text-slate-600">
              {selectedVariant?.duration_days || packageData?.duration_days}{" "}
            </span>
          </div>
        </div>

        <div className="px-4 mb-4">
          <Card className="border-slate-200 bg-white text-slate-900 shadow-sm">
            <CardContent className="p-5">
              <h3 className="mb-2 text-lg font-semibold text-slate-900">
                Description
              </h3>
              <div className="relative">
                <div
                  className={`whitespace-pre-line text-base text-slate-600 transition-all ${
                    isExpanded ? "line-clamp-none" : "line-clamp-3"
                  }`}
                >
                  {description || ""}
                </div>

                {shouldShowToggle && !isExpanded && (
                  <div className="absolute bottom-0 left-0 right-0 flex h-8 items-end justify-center bg-gradient-to-t from-white to-transparent pt-4">
                    <button
                      onClick={() => setIsExpanded(true)}
                      className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      <ChevronDown className="h-4 w-4" />
                      Show more
                    </button>
                  </div>
                )}

                {shouldShowToggle && isExpanded && (
                  <div className="pt-2">
                    <button
                      onClick={() => setIsExpanded(false)}
                      className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      <ChevronUp className="h-4 w-4" />
                      Show less
                    </button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Package Variants - Mobile */}
        <div className="px-4 mb-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-3">
            Select Your Package
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {enhancedVariants.map((variant, index) => (
              <button
                key={variant?.id || index}
                onClick={() => handleVariantSelect(index)}
                className={`w-full text-left px-4 py-2 rounded-lg border-2 transition-colors ${
                  selectedVariant?.id === variant?.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="">
                  <span className="font-semibold text-ellipsis text-start line-clamp-2 leading-tight text-slate-800">
                    {variant?.name}
                  </span>
                </div>
                {variant?.duration_days && (
                  <div className="text-sm text-slate-500">
                    <span>{variant?.duration_days}</span>
                  </div>
                )}
                {packageData?.priceVisible && <div className="mt-1 text-md font-bold text-start text-blue-600 whitespace-nowrap">
                  {formatToINR(variant?.price)}
                  {variant?.type ? (
                    <>
                      /
                      <span className="text-sm font-medium text-black">
                        {variant?.type}
                      </span>
                    </>
                  ) : null}
                </div>}
              </button>
            ))}
          </div>
        </div>

        {/* Inclusions Card */}
        <div id="inclusions" ref={inclusionsRef} className="px-4">
          <Card className="mb-6 border-slate-200 bg-white text-slate-900 shadow-sm">
            <CardContent className="p-5">
              <h4 className="text-lg font-bold text-slate-800 mb-4">
                What&apos;s Included in {selectedVariant?.name}
              </h4>
              {currentInclusions.length > 0 ? (
                <div className="space-y-3">
                  {currentInclusions.map(
                    (feature, index) =>
                      feature !== "" && (
                        <div key={index} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-600">
                            {feature}
                          </span>
                        </div>
                      )
                  )}
                </div>
              ) : (
                <div className="text-slate-400 text-sm italic">
                  No inclusions specified for this package
                </div>
              )}

              {packageData?.priceVisible && <div className="border-t pt-4 mt-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-800">
                    Total Price
                  </span>
                  <span className="text-2xl font-bold text-blue-600">
                    {formatToINR(totalPrice)}
                  </span>
                </div>
              </div>}
            </CardContent>
          </Card>
        </div>

        {/* Related Services */}
        {relatedServices && relatedServices.length > 0 && (
          <div className="px-4 pb-6">
            <RelatedServicesList
              services={relatedServices}
              title="You May Also Like"
              baseUrl={baseUrl}
            />
          </div>
        )}

        {/* Modals */}
        <CustomPackageModal
          open={customModalOpen}
          onOpenChange={setCustomModalOpen}
        />

        <MediaModal
          media={media}
          initialIndex={currentImageIndex}
          isOpen={isMediaModalOpen}
          onClose={closeMediaModal}
        />
      </div>

      {/* Mobile Footer Buttons */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-3 flex gap-3">
        <Button
          className="flex-1 bg-blue-600 hover:bg-blue-700"
          size="lg"
          onClick={handleContactClick}
          disabled={!selectedDate}
        >
          Book Now
        </Button>

        <Button
          variant="outline"
          className="w-fit border-slate-200 bg-white text-slate-900 hover:bg-slate-50 hover:text-slate-900"
          size="lg"
          onClick={handleCustomPackage}
        >
          Custom Package
        </Button>
      </div>
    </div>
  );
}
