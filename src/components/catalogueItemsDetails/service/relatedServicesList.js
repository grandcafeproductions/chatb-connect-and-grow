// RelatedServicesList
"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, MapPin } from "lucide-react";
import { formatToINR } from "@/utils/price/priceUtil";
import { useIsMobile } from "@/hooks/screen/use-mobile";

export function RelatedServicesList({
  services,
  title = "Related Packages",
  subtitle = "Explore similar experiences you might enjoy",
  baseUrl = "",
}) {
  if (!services || services.length === 0) return null;
  const isMobile = useIsMobile();
  return (
    <section className="mx-auto max-w-7xl mb-4">
      <div className="flex sm:flex-row sm:items-end justify-between gap-3 md:mb-8 mb-4">
        <div>
          <h2 className="text-xl md:text-4xl md:font-bold text-slate-900">
            {title}
          </h2>
          {subtitle && (
            <p className="hidden md:block text-slate-600 text-sm md:text-md md:mt-2 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        <Link
          href={`${baseUrl}${
            isMobile
              ? `/products?catalogue=${services[0]?.catalogId?.slug || ""}`
              : `?catalogue=${services[0]?.catalogId?.slug || ""}`
          }`}
          className="flex-shrink-0 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium group"
        >
          View all
          <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="md:hidden -mx-4 px-4 overflow-x-auto scrollbar-hide">
        <div className="flex gap-3 snap-x snap-mandatory">
          {services.slice(0, 8).map((service, index) => (
            <div
              key={`mobile-${index}-${service?._id}`}
              className="min-w-[70%] snap-start"
            >
              <Card className="h-full overflow-hidden border border-slate-200 bg-white text-slate-900 shadow-sm transition-shadow group hover:shadow-xl">
                <Link href={`${baseUrl}/service/${service?.slug || ""}`}>
                  <div className="relative h-40 sm:h-44 overflow-hidden cursor-pointer">
                    <img
                      src={service?.images?.[0] || ""}
                      alt={service?.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    {/* Optional: Add a quick view overlay on mobile */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
                <CardContent className="p-3 sm:p-3 flex flex-col h-fit">
                  {/* Location and duration - stacked on mobile, inline on larger */}
                  <div
                    className="flex flex-row flex-nowrap items-center gap-2 md:gap-4 
                text-xs text-slate-600 md:mb-2 mb-1  min-w-0"
                  >
                    {service?.location && (
                      <div className="flex items-center gap-1 min-w-0 flex-1">
                        <MapPin className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
                        <span className="truncate text-xs">
                          {service?.location}
                        </span>
                      </div>
                    )}
                  </div>

                  <Link href={`${baseUrl}/service/${service?.slug || ""}`}>
                    <h3
                      className="text-sm sm:text-base md:text-md 
                                       font-semibold text-slate-800 
                                       mb-1 md:mb-3 
                                       hover:text-blue-600 transition-colors 
                                       cursor-pointer 
                                       line-clamp-2 
                                       min-h-[2.5rem] sm:min-h-[3rem] md:min-h-[3.2rem]"
                    >
                      {service?.name}
                    </h3>
                  </Link>

                  {/* Price section - optimized for mobile */}
                  <div className="s-stretch">
                    <div className="w-full ">
                      {service?.priceVisible && (
                        <span className="text-xs text-slate-500 block">
                          Starting from
                        </span>
                      )}
                      <div className="flex justify-between items-baseline gap-1">
                        {service?.priceVisible && (
                          <span className="text-md  md:text-lg font-bold text-blue-600">
                            {formatToINR(service?.price)}
                          </span>
                        )}
                        <Link
                          href={`${baseUrl}/service/${service?.slug || ""}`}
                          className="flex items-center"
                        >
                          <div className="hidden md:block group-hover:text-blue-500 ">
                            Details
                          </div>
                          <div className="hidden  sm:flex  cursor-pointer items-center h-fit    text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ChevronRight className="h-5 w-5" />
                          </div>
                        </Link>
                        <Link
                          href={`${baseUrl}/service/${service?.slug || ""}`}
                          className="sm:hidden bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-2 md:gap-2">
        {services.slice(0, isMobile ? 4 : 5).map((service) => {
          return (
            <Card className="h-full overflow-hidden border border-slate-200 bg-white text-slate-900 shadow-sm transition-shadow group hover:shadow-xl">
              <Link href={`${baseUrl}/service/${service?.slug || ""}`}>
                <div className="relative h-40 sm:h-44 overflow-hidden cursor-pointer">
                  <img
                    src={service?.images?.[0] || ""}
                    alt={service?.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  {/* Optional: Add a quick view overlay on mobile */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
              <CardContent className="p-3 sm:p-3 flex flex-col h-fit">
                {/* Location and duration - stacked on mobile, inline on larger */}
                <div
                  className="flex flex-row flex-nowrap items-center gap-2 md:gap-4 
                text-xs text-slate-600 md:mb-2 mb-1  min-w-0"
                >
                  {service?.location && (
                    <div className="flex items-center gap-1 min-w-0 flex-1">
                      <MapPin className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
                      <span className="truncate text-xs">
                        {service?.location}
                      </span>
                    </div>
                  )}
                </div>

                <Link href={`${baseUrl}/service/${service?.slug || ""}`}>
                  <h3
                    className="text-sm sm:text-base md:text-md 
                                       font-semibold text-slate-800 
                                       mb-1 md:mb-3 
                                       hover:text-blue-600 transition-colors 
                                       cursor-pointer 
                                       line-clamp-2 
                                       min-h-[2.5rem] sm:min-h-[3rem] md:min-h-[3.2rem]"
                  >
                    {service?.name}
                  </h3>
                </Link>

                {/* Price section - optimized for mobile */}
                <div className="s-stretch">
                  <div className="w-full ">
                    {service?.priceVisible && (
                      <span className="text-xs text-slate-500 block">
                        Starting from
                      </span>
                    )}
                    <div className="flex justify-between items-baseline gap-1">
                      {service?.priceVisible && (
                        <span className="text-md  md:text-lg font-bold text-blue-600">
                          {formatToINR(service?.price)}
                        </span>
                      )}
                      <Link
                        href={`${baseUrl}/service/${service?.slug || ""}`}
                        className="flex items-center"
                      >
                        <div className="hidden md:block group-hover:text-blue-500 ">
                          Details
                        </div>
                        <div className="hidden  sm:flex  cursor-pointer items-center h-fit    text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <ChevronRight className="h-5 w-5" />
                        </div>
                      </Link>
                      <Link
                        href={`${baseUrl}/service/${service?.slug || ""}`}
                        className="sm:hidden bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
