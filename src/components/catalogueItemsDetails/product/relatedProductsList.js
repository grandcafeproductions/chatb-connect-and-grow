"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ProductCard } from "./productCard";
import { useIsMobile } from "@/hooks/screen/use-mobile";

export function RelatedProductsList({
  products,
  title = "Related Products",
  subtitle = "Explore similar experiences you might enjoy",
  baseUrl = "",
}) {
  if (!products || products.length === 0) return null;
  const isMobile = useIsMobile();
  return (
    <section className="mx-auto max-w-7xl px-4 mb-4">
      <div className="flex sm:flex-row sm:items-end justify-between gap-3 md:mb-8 mb-4">
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900">
            {title}
          </h2>

          {subtitle && (
            <p className="text-slate-600 text-sm md:text-md md:mt-2 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        <Link
          href={`${baseUrl}${
            isMobile
              ? `/products?catalogue=${products[0]?.catalogId?.slug || ""}`
              : `?catalogue=${products[0]?.catalogId?.slug || ""}`
          }`}
          className="flex-shrink-0 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium group"
        >
          View all
          <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* mobile: horizontal scroll | desktop: grid */}
      <div>
        {/* mobile scroll */}
        <div className="md:hidden -mx-4 px-4 overflow-x-auto scrollbar-hide">
          <div className="flex gap-3 snap-x snap-mandatory">
            {products.slice(0, 8).map((product, index) => (
              <div
                key={`mobile-${index}-${product?._id}`}
                className="min-w-[70%] snap-start"
              >
                <ProductCard product={product} baseUrl={baseUrl} />
              </div>
            ))}
          </div>
        </div>

        {/* desktop grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-5 gap-3">
          {products.slice(0, 5).map((product, index) => (
            <ProductCard
              key={`desktop-${index}-${product?._id}`}
              product={product}
              baseUrl={baseUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
