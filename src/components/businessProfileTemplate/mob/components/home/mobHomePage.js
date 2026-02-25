"use client";
import React, { useEffect, useState } from "react";
import Header from "../header";
import MobFooter from "../mobFooter";
import AlertModal from "@/components/ui/modal/alertModal";
import MobFeaturedProducts from "../../sections/home/mobFeaturedProducts";
import MobCatalogue from "./mobCatalogue";
import FlashSale from "../../sections/home/flashSale";
import ShopByCategory from "../../sections/home/shopByCategory";
import ContactModal from "./contactModal";

const MobHomePage = ({
  pageDetails,
  viewMode,
  isEditMode = false,
  baseUrl = "",
  logo = "",
  fixedSections,
  catalogue = [],
  products = [],
}) => {
  const colorPalette = pageDetails?.colorPalette || {};
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const logoText =
    fixedSections?.section?.headerSection?.values?.find(
      (item) => item.key === "Logo text"
    )?.value || "";

  const sections =
    pageDetails?.sections
      ?.filter(
        (section) =>
          section.viewMode === "both" || section.viewMode === viewMode
      )
      ?.sort((a, b) => a.indexPosition - b.indexPosition) || [];
  const banners = sections.filter((s) => s.name === "Banner");
  const visibleBanners = (banners || []).filter(
    (section) => section.status === "show"
  );

  const componentMap = {
    "Shop by Category": ShopByCategory,
    "Featured Products": MobFeaturedProducts,
    "Flash Sale": FlashSale,
  };

  // Auto slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  const renderSection = (section) => {
    if (section?.status === "hide") return null;

    const Component = componentMap[section.name];
    if (!Component) return null;

    return (
      <React.Fragment key={section._id}>
        <Component
          data={section}
          isEditMode={isEditMode}
          viewMode={viewMode}
          colorPalette={colorPalette}
          baseUrl={baseUrl}
          logo={logo}
          pageDetails={pageDetails}
          products={products}
        />
      </React.Fragment>
    );
  };

  const shopByCategorySection = sections.find(
    (section) => section?.name === "Shop by Category"
  );

  const featuredProductsSection = sections.find(
    (section) => section?.name === "Featured Products"
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header
        logo={logo}
        title={logoText}
        baseUrl={baseUrl}
        showContact={true}
        showLocation={true}
        accountTypeId={pageDetails?.accountTypeId}
      />
      <div className="py-4">
        <div className="block mx-4 mt -4 rounded-xl relative h-40">
          {visibleBanners.map((section, index) => {
            const title =
              section.values?.find((v) => v.key === "Title")?.value || "";
            const subtitle =
              section.values?.find((v) => v.key === "Description")?.value || "";
            const image =
              section.values?.find((v) => v.key === "Image")?.value || "";
            return (
              <div
                key={`${section._id}-${index}`}
                className={`absolute top-0 left-0 w-full h-40 transition-opacity duration-1000 ${
                  index === currentIndex
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                {image && (
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover rounded-xl"
                  />
                )}
                {(title || subtitle) && (
                  <div className="absolute inset-0 px-6 py-8 text-white flex flex-col justify-center bg-black/10 bg-opacity-40 rounded-xl">
                    {title && (
                      <h2 className="text-2xl font-bold mb-2">{title}</h2>
                    )}
                    {subtitle && <p>{subtitle}</p>}
                  </div>
                )}
              </div>
            );
          })}
          {/* Navigation dots */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {visibleBanners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex ? "bg-white" : "bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {shopByCategorySection && renderSection(shopByCategorySection)}
        <MobCatalogue
          catalogue={catalogue}
          baseUrl={baseUrl}
          pageDetails={pageDetails}
        />

        {featuredProductsSection && renderSection(featuredProductsSection)}
        {sections
          .filter((s) => s.name === "Flash Sale")
          .map((section, index) => (
            <div key={section?._id || `flash-sale-${index}`} className="">
              {renderSection(section)}
            </div>
          ))}
      </div>
      {fixedSections?.section?.mobFooterSection && (
        <MobFooter
          fixedSections={fixedSections}
          isEditMode={isEditMode}
          viewMode={viewMode}
          colorPalette={colorPalette}
          baseUrl={baseUrl}
          logo={logo}
        />
      )}
      <ContactModal pageDetails={pageDetails} />
      <AlertModal setSnackbar={setSnackbar} snackbar={snackbar} />
    </div>
  );
};

export default MobHomePage;
