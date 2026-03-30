"use client";

import React, { useEffect, useRef, useState } from "react";
import MobileHeader from "../foodbox/MobileHeader";
import DesktopHeader from "../foodbox/DesktopHeader";
import HeroBanner from "../foodbox/HeroBanner";
import OfferBanner from "../foodbox/OfferBanner";
import CategoryFilter from "../foodbox/CategoryFilter";
import FoodGrid from "../foodbox/FoodGrid";
import DesktopFooter from "../foodbox/DesktopFooter";
import MobileFooter from "../foodbox/MobileFooter";
import CartDrawer from "../foodbox/CartDrawer";
import CheckoutModal from "../foodbox/CheckoutModal";
import LocationSelector from "../foodbox/LocationSelector";
import Providers from "../providers";
import {
  getBusinessProfileWebsiteProductServicesCataloguesApi,
  getBusinessProfileWebsitePublishedCatalogueItemsApi,
} from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";

const getSectionValue = (section, key) =>
  section?.values?.find((item) => item.key === key)?.value || "";

const HomePage = ({
  pageDetails,
  viewMode,
  isEditMode = false,
  baseUrl = "",
  logo = "",
  fixedSections,
}) => {
  const accountTypeId = pageDetails?.accountTypeId;
  console.log("pageDetails viewMode", viewMode);
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [catalogue, setCatalogue] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isProductsLoading, setIsProductsLoading] = useState(false);
  const [hasMoreProducts, setHasMoreProducts] = useState(false);
  const [totalProductCount, setTotalProductCount] = useState(0);
  const [page, setPage] = useState(1);
  const loadMoreRef = useRef(null);

  const headerValues = fixedSections?.section?.headerSection?.values || [];
  const primaryColor =
    headerValues.find((item) => item.key === "Logo text 1 Color")?.value ||
    "#f34a16";
  const secondaryColor =
    headerValues.find((item) => item.key === "Logo text 2 Color")?.value ||
    "#ffb300";

  const shouldRenderMobileView = viewMode === "mobile" || viewMode === "both";
  const shouldRenderDesktopView =
    viewMode === "desktop" || viewMode === "both";

  const sections =
    pageDetails?.sections
      ?.filter(
        (section) =>
          (section.viewMode === "both" || section.viewMode === viewMode) &&
          section.status !== "hide",
      )
      ?.sort((a, b) => a.indexPosition - b.indexPosition) || [];

  const banners = sections.filter((section) => section.name === "Banner");
  const offerTitleSection = sections.find(
    (section) => section.name === "Offers For You",
  );
  const offerCardSections = sections.filter(
    (section) => section.name === "Offer Card",
  );
  const catalogueTitleSection = sections.find(
    (section) => section.name === "Catalogue Title",
  );
  const popularItemsSection = sections.find(
    (section) => section.name === "Popular Items",
  );
  const productsTitleSection = sections.find(
    (section) => section.name === "Products Title",
  );

  useEffect(() => {
    if (banners.length <= 1) {
      setCurrentBannerIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [banners.length]);

  useEffect(() => {
    const fetchCatalogue = async () => {
      if (!accountTypeId) return;
      try {
        const response =
          await getBusinessProfileWebsiteProductServicesCataloguesApi({
            accountTypeId,
          });
        setCatalogue(response.data || []);
      } catch (error) {
        console.error("Error fetching catalogue:", error);
      }
    };

    fetchCatalogue();
  }, [accountTypeId]);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        if (!accountTypeId) return;

        const catalogueSlug = popularItemsSection?.values?.find(
          (item) => item.key === "group-catalogue-slug",
        )?.value;

        const response =
          await getBusinessProfileWebsitePublishedCatalogueItemsApi({
            accountTypeId,
            slug: catalogueSlug,
            page: 1,
            limit: 4,
          });

        setFeaturedProducts(response.data || []);
      } catch (error) {
        console.error("Error fetching featured products:", error);
      }
    };

    fetchFeaturedProducts();
  }, [accountTypeId, popularItemsSection?._id]);

  useEffect(() => {
    setPage(1);
    setProducts([]);
    setHasMoreProducts(false);
  }, [accountTypeId, activeCategory, searchQuery]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        if (!accountTypeId) return;

        setIsProductsLoading(true);
        const response =
          await getBusinessProfileWebsitePublishedCatalogueItemsApi({
            accountTypeId,
            catalogId: activeCategory === "all" ? null : activeCategory,
            search: searchQuery,
            page,
            limit: 12,
          });

        const nextItems = response.data || [];
        const totalPages = response.size || 1;
        const totalRecords = response?.totalRecords || nextItems.length;

        setProducts((prev) =>
          page === 1 ? nextItems : [...prev, ...nextItems],
        );
        setTotalProductCount(totalRecords);
        setHasMoreProducts(page < totalPages);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsProductsLoading(false);
      }
    };

    fetchProducts();
  }, [accountTypeId, activeCategory, page, searchQuery]);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || isProductsLoading || !hasMoreProducts) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMoreProducts, isProductsLoading]);

  return (
    <div className="food-box-delight-theme">
      <Providers pageDetails={pageDetails}>
        <div className="min-h-screen bg-background pb-20 lg:pb-0">
        {shouldRenderMobileView && fixedSections?.section?.headerSection && (
          <MobileHeader
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            fixedSections={fixedSections}
            isEditMode={isEditMode}
            viewMode={viewMode}
            baseUrl={baseUrl}
            logo={logo}
          />
        )}

        {shouldRenderDesktopView && fixedSections?.section?.headerSection && (
          <DesktopHeader
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            fixedSections={fixedSections}
            isEditMode={isEditMode}
            viewMode={viewMode}
            baseUrl={baseUrl}
            logo={logo}
          />
        )}

        {banners.length > 0 && (
          <section className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentBannerIndex * 100}%)` }}
            >
              {banners.map((banner) => (
                <div key={banner._id} className="w-full flex-shrink-0">
                  <HeroBanner section={banner} viewMode={viewMode} />
                </div>
              ))}
            </div>

            {banners.length > 1 && (
              <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
                {banners.map((banner, index) => (
                  <button
                    key={banner._id}
                    type="button"
                    onClick={() => setCurrentBannerIndex(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      index === currentBannerIndex ? "w-6 bg-white" : "w-2.5 bg-white/50"
                    }`}
                    aria-label={`Go to banner ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        <OfferBanner
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          viewMode={viewMode}
          title={getSectionValue(offerTitleSection, "title")}
          offerCards={offerCardSections}
        />

        <CategoryFilter
          catalogue={catalogue}
          active={activeCategory}
          onSelect={setActiveCategory}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          viewMode={viewMode}
          title={getSectionValue(catalogueTitleSection, "Title")}
        />

        {activeCategory === "all" && !searchQuery && (
          <FoodGrid
            items={featuredProducts}
            title={getSectionValue(popularItemsSection, "Title")}
            primaryColor={primaryColor}
            secondaryColor={secondaryColor}
            viewMode={viewMode}
          />
        )}

        <FoodGrid
          items={products}
          title={
            activeCategory === "all"
              ? getSectionValue(productsTitleSection, "Title")
              : `${totalProductCount || products.length} items found`
          }
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          viewMode={viewMode}
        />

        <div ref={loadMoreRef} className="flex min-h-12 items-center justify-center">
          {isProductsLoading && (
            <p className="text-sm text-muted-foreground">Loading more items...</p>
          )}
        </div>

        {shouldRenderDesktopView && (
          <DesktopFooter
            fixedSections={fixedSections}
            baseUrl={baseUrl}
            primaryColor={primaryColor}
            secondaryColor={secondaryColor}
            viewMode={viewMode}
            logo={logo}
          />
        )}

        {shouldRenderMobileView && (
          <MobileFooter
            fixedSections={fixedSections}
            baseUrl={baseUrl}
            primaryColor={primaryColor}
            secondaryColor={secondaryColor}
            viewMode={viewMode}
          />
        )}

        <CartDrawer primaryColor={primaryColor} secondaryColor={secondaryColor} />
        <CheckoutModal primaryColor={primaryColor} secondaryColor={secondaryColor} />
        <LocationSelector
          accountTypeId={accountTypeId}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
        />
      </div>
      </Providers>
    </div>
  );
};

export default HomePage;
