"use client";

import { useState, useCallback, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Clock,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { formatToINR } from "@/utils/price/priceUtil";
import { useSearchParams } from "next/navigation";
import { CustomPackageModal } from "./customPackageModal";
import { MediaModal } from "../MediaModal/MediaModal";
import { RelatedServicesList } from "./relatedServicesList";

export default function CatalogueServiceDetailsDesktop({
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

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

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

      const currentPath = window.location.pathname;
      const params = new URLSearchParams(searchParams?.toString() || "");
      params.set("chat", "open");
      params.set("source", "travelEnquiryRequest");

      const newUrl = `${currentPath}?${params.toString()}`;
      router.push(newUrl);
    } catch (error) {
      console.error("Error handling contact click:", error);
    }
  };

  const handleVariantSelect = (index) => {
    setSelectedVariantIndex(index);
  };

  const description =
    packageData?.full_description || packageData?.description || "";
  const descriptionLines = description.split("\n");
  const shouldShowToggle = descriptionLines.length > 6;

  return (
    <div className="min-h-screen mx-auto max-w-7xl">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-4">
        <div className="space-y-3 mb-6 px-2">
          <h1 className="text-3xl font-bold text-slate-900 leading-tight">
            {packageData?.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-7 gap-8">
          {/* Left Column - Images and Description */}
          <div className="lg:col-span-4">
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-[4/2] rounded-2xl overflow-hidden bg-slate-200 cursor-pointer group">
                {images.length > 0 && (
                  <>
                    <img
                      src={images[currentImageIndex]}
                      alt={packageData?.title}
                      className="w-full h-full object-cover"
                      onClick={openMediaModal}
                    />
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100">
                        <Maximize2 className="h-4 w-4" />
                      </div>
                    </div>
                  </>
                )}

                {images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-6 w-6 text-slate-800" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-6 w-6 text-slate-800" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {images.length > 0 && (
                <div className="flex gap-3 overflow-x-auto py-2 scrollbar-hide">
                  {images.map((image, index) => (
                    <button
                      key={`thumb-${index}`}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-24 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex
                          ? "border-blue-600 ring-2 ring-blue-100"
                          : "border-transparent hover:border-slate-300"
                      }`}
                      aria-label={`View image ${index + 1}`}
                    >
                      <img
                        src={image}
                        alt={`${packageData?.title} - ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = "/placeholder-thumb.jpg";
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description Card */}
            <Card className="mt-6 border-slate-200 bg-white text-slate-900 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between gap-2 text-slate-600 mb-4">
                  <h1 className="text-2xl font-bold text-left text-slate-800">
                    Package Description
                  </h1>
                  <div className="flex items-center gap-4">
                    {packageData?.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 flex-shrink-0" />
                        <span className="truncate">
                          {packageData?.location}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 flex-shrink-0" />
                      <span>
                        {selectedVariant?.duration_days ||
                          packageData?.duration_days}{" "}
                        Days
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="relative">
                    <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                      {isExpanded
                        ? description
                        : `${descriptionLines.slice(0, 8).join("\n")}`}
                    </p>

                    {!isExpanded && shouldShowToggle && (
                      <div className="absolute -bottom-2 left-0 right-0 flex justify-center">
                        <div className="inline-flex items-center gap-1 bg-white shadow rounded-full px-4 py-1.5">
                          <button
                            onClick={() => setIsExpanded(true)}
                            className="flex items-center gap-1 text-sm font-medium text-gray-400 hover:text-blue-700"
                          >
                            <ChevronDown className="h-4 w-4" />
                            Show more
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {isExpanded && shouldShowToggle && (
                    <div className="flex justify-center mt-4">
                      <button
                        onClick={() => setIsExpanded(false)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-700 px-4 py-2 rounded-full hover:bg-slate-100 transition-all"
                      >
                        <ChevronUp className="h-4 w-4" />
                        Show Less
                      </button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Booking Panel */}
          <div className="lg:col-span-3">
            <Card className="sticky top-6 border-slate-200 bg-white text-slate-900 shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-4">
                  Select Your Package
                </h3>

                {/* Package Variants */}
                <div className="grid grid-cols-1 gap-3 mb-6">
                  {enhancedVariants.map((variant, index) => (
                    <button
                      key={variant?.id || index}
                      onClick={() => handleVariantSelect(index)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
                        selectedVariant?.id === variant?.id
                          ? "border-blue-600 bg-blue-50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-ellipsis text-start line-clamp-1 text-slate-800">
                          {variant?.name}
                        </span>
                        {packageData?.priceVisible &&<span className="text-md font-bold text-end text-blue-600 whitespace-nowrap">
                          {formatToINR(variant?.price)}
                          {variant?.type ? (
                            <>
                              /
                              <span className="text-sm font-medium text-black">
                                {variant?.type}
                              </span>
                            </>
                          ) : null}
                        </span>}
                      </div>
                      <div className="text-sm text-slate-500">
                        <span>{variant?.duration_days || ""}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Inclusions */}
                <div className="space-y-4 my-2">
                  <h4 className="text-md font-bold text-slate-800">
                    What&apos;s Included in {selectedVariant?.name}
                  </h4>
                  {currentInclusions.length > 0 ? (
                    currentInclusions.map((feature, index) =>
                      feature !== "" ? (
                        <div key={index} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-600">
                            {feature}
                          </span>
                        </div>
                      ) : null
                    )
                  ) : (
                    <div className="text-slate-400 text-sm italic">
                      No inclusions specified for this package
                    </div>
                  )}
                </div>

                {/* Price Summary */}
                {packageData?.priceVisible && <div className="border-t pt-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-slate-800">
                      Total Price
                    </span>
                    <span className="text-2xl font-bold text-blue-600">
                      {formatToINR(totalPrice)}
                    </span>
                  </div>
                </div>}

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    size="lg"
                    onClick={handleContactClick}
                    disabled={!selectedDate}
                  >
                    Book Now
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full border-slate-200 bg-white text-slate-900 hover:bg-slate-50 hover:text-slate-900"
                    size="lg"
                    onClick={handleCustomPackage}
                  >
                    Custom Requirement
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Related Services */}
      {relatedServices && relatedServices.length > 0 && (
        <div className="container mx-auto px-4 pb-8">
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
  );
}
