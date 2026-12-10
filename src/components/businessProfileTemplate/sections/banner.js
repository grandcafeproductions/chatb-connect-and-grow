"use client";
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Banner = ({ banners }) => {
  // ✅ Only take banners with status "show"
  const visibleBanners = (banners || []).filter(
    (section) => section.status === "show"
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    if (!visibleBanners || visibleBanners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % visibleBanners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [visibleBanners]);

  if (!visibleBanners || visibleBanners.length === 0) return null;

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % visibleBanners.length);
  const prevSlide = () =>
    setCurrentIndex(
      (prev) => (prev - 1 + visibleBanners.length) % visibleBanners.length
    );

  return (
    <div className="relative h-48 sm:h-56 lg:h-64 rounded-2xl overflow-hidden shadow-lg">
      {/* Slider wrapper */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {visibleBanners.map((section, idx) => {
          const title =
            section.values?.find((v) => v.key === "Title")?.value || "";
          const subtitle =
            section.values?.find((v) => v.key === "Description")?.value || "";
          const image =
            section.values?.find((v) => v.key === "Image")?.value || "";

          return (
            <div
              key={section._id}
              className="min-w-full h-full relative flex-shrink-0 group"
            >
              {image && (
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${image})` }}
                />
              )}
              <div className={`absolute inset-0  opacity-80`} />

              {/* Content */}
              <div className="relative h-full flex items-center justify-between px-6 sm:px-8 lg:px-12 text-white">
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                    {title}
                  </h2>
                  {subtitle && (
                    <p className="text-sm sm:text-base lg:text-lg opacity-90 mb-4">
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation arrows */}
      {visibleBanners.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 
                       flex items-center justify-center
                       bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 
                       flex items-center justify-center
                       bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Pagination dots */}
      {visibleBanners.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {visibleBanners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full ${
                idx === currentIndex ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Banner;
