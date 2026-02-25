"use client";
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { useIsMobile } from "@/hooks/screen/use-mobile";
export const MediaModal = ({ media, initialIndex, isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const isMobile = useIsMobile();

  // Minimum swipe distance (px)
  const minSwipeDistance = 50;

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen, initialIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prevMedia();
      if (e.key === "ArrowRight") nextMedia();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const nextMedia = () => {
    setCurrentIndex((prev) => (prev + 1) % media.length);
  };

  const prevMedia = () => {
    setCurrentIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) nextMedia();
    if (isRightSwipe) prevMedia();
  };

  if (!isOpen) return null;

  const currentItem = media[currentIndex];

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-95">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all"
        aria-label="Close modal"
      >
        <X className="h-6 w-6" />
      </button>

      {/* Navigation arrows - Desktop */}
      {!isMobile && media.length > 1 && (
        <>
          <button
            onClick={prevMedia}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all z-10"
            aria-label="Previous media"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextMedia}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all z-10"
            aria-label="Next media"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      {/* Media container */}
      <div
        className="relative w-full h-full flex items-center justify-center p-4"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Current media */}
        <div className="relative max-w-full max-h-full flex items-center justify-center">
          {currentItem?.type === "video" ? (
            <div className="w-full max-w-4xl">
              <video
                src={currentItem.src}
                controls
                controlsList="nodownload"
                playsInline
                preload="metadata"
                poster={media.find((m) => m.type === "image")?.src || undefined}
                className="w-full h-auto max-h-[85vh] rounded-lg"
              />
            </div>
          ) : (
            <img
              src={currentItem?.src || ""}
              alt={`Product image ${currentIndex + 1}`}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              loading="eager"
            />
          )}
        </div>

        {/* Mobile swipe indicators */}
        {isMobile && media.length > 1 && (
          <div className="absolute bottom-20 left-0 right-0 flex justify-center space-x-2">
            {media.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "bg-white scale-125" : "bg-gray-500"
                }`}
              />
            ))}
          </div>
        )}

        {/* Media counter */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full bg-black bg-opacity-50 text-white text-sm font-medium">
          {currentIndex + 1} / {media.length}
        </div>
      </div>

      {/* Thumbnail strip - Desktop */}
      {media.length > 1 && !isMobile && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden lg:flex space-x-2 p-2 bg-black bg-opacity-30 rounded-lg backdrop-blur-sm">
          {media.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`flex-shrink-0 w-16 h-16 rounded overflow-hidden border-2 transition-all duration-200 ${
                idx === currentIndex
                  ? "border-white scale-105"
                  : "border-transparent opacity-60 hover:opacity-100 hover:scale-105"
              }`}
            >
              {item.type === "image" ? (
                <img
                  src={item.src || ""}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-white/90 text-black flex items-center justify-center text-xs font-semibold">
                    ▶
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Mobile navigation */}
      {isMobile && media.length > 1 && (
        <div className="absolute bottom-0 left-0 right-0 flex justify-between p-4">
          <button
            onClick={prevMedia}
            className="p-3 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all active:scale-95"
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextMedia}
            className="p-3 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all active:scale-95"
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
};
