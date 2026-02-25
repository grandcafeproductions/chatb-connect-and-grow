import React, { useState, useEffect } from "react";
import { X, Check } from "lucide-react";

// Enhanced FilterModal component
export const FilterModal = ({
  isOpen,
  onClose,
  sortBy,
  setSortBy,
  priceRange,
  setPriceRange,
  maxPrice,
  filters,
  setFilters,
  onApplyFilters,
}) => {
  if (!isOpen) return null;

  const sortOptions = [
    { value: "name", label: "Name (A-Z)" },
    { value: "price-low", label: "Price (Low to High)" },
    { value: "price-high", label: "Price (High to Low)" },
    { value: "rating", label: "Customer Rating" },
    { value: "newest", label: "Newest First" },
  ];

  const handleApply = () => {
    onApplyFilters();
    onClose();
  };

  const handleReset = () => {
    setPriceRange([0, maxPrice || 200000]);
    setSortBy("name");
    setFilters({
      inStockOnly: false,
      freeShipping: false,
      onSale: false,
      minRating: 0,
    });
  };

  const handleRatingChange = (rating) => {
    setFilters((prev) => ({
      ...prev,
      minRating: prev.minRating === rating ? 0 : rating,
    }));
  };

  const handleCheckboxChange = (filterName) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: !prev[filterName],
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full bg-white rounded-t-2xl max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Filters & Sort
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {/* Sort By */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Sort By</h3>
            <div className="space-y-2">
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSortBy(option.value)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border ${
                    sortBy === option.value
                      ? "border-blue-600 bg-blue-50 text-blue-600"
                      : "border-gray-200 bg-white text-gray-700"
                  } hover:border-blue-600 transition-colors`}
                >
                  <span>{option.label}</span>
                  {sortBy === option.value && <Check className="h-4 w-4" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">
                  Minimum Price
                </label>
                <input
                  type="range"
                  min={0}
                  max={maxPrice}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  value={priceRange[0]}
                  onChange={(e) => {
                    const val = Math.min(
                      parseInt(e.target.value, 10),
                      priceRange[1]
                    );
                    setPriceRange([val, priceRange[1]]);
                  }}
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>₹0</span>
                  <span>₹{priceRange[0]}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-600 mb-1">
                  Maximum Price
                </label>
                <input
                  type="range"
                  min={0}
                  max={maxPrice}
                  value={priceRange[1]}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  onChange={(e) => {
                    const val = Math.max(
                      parseInt(e.target.value, 10),
                      priceRange[0]
                    );
                    setPriceRange([priceRange[0], val]);
                  }}
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>₹{priceRange[1]}</span>
                  <span>₹{maxPrice || 200000}+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Availability Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Availability
            </h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={() => handleCheckboxChange("inStockOnly")}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">In Stock Only</span>
              </label>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={filters.freeShipping}
                  onChange={() => handleCheckboxChange("freeShipping")}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Free Shipping</span>
              </label>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={filters.onSale}
                  onChange={() => handleCheckboxChange("onSale")}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">On Sale</span>
              </label>
            </div>
          </div>

          {/* Rating Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Customer Rating
            </h3>
            <div className="space-y-2">
              {[4, 3, 2, 1].map((rating) => (
                <label key={rating} className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={filters.minRating === rating}
                    onChange={() => handleRatingChange(rating)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 ${
                          i < rating ? "text-yellow-400" : "text-gray-300"
                        }`}
                      >
                        ★
                      </div>
                    ))}
                    <span className="text-sm text-gray-700 ml-1">& Up</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="flex space-x-3">
            <button
              onClick={handleReset}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-100 transition-colors"
            >
              Reset
            </button>
            <button
              onClick={handleApply}
              className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
