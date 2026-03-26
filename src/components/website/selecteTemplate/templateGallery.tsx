"use client";

import TemplatesPagination from "@/components/website/selecteTemplate/templatesPagination";
import { Eye, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type WebsiteTemplate = {
  _id?: string;
  id?: string;
  name?: string;
  slug?: string;
  description?: string;
  previewImage?: string;
  category?: string;
  tags?: string[];
  templateSource?: string;
  additionalData?: { previewUrl?: string };
};

const CATEGORIES = [
  { value: "all", label: "All templates" },
  { value: "ecommerce", label: "Ecommerce" },
  { value: "business", label: "Business" },
  { value: "portfolio", label: "Portfolio" },
  { value: "landing", label: "Landing" },
  { value: "blog", label: "Blog" },
  { value: "custom", label: "Custom" },
];

export default function TemplateGallery({
  templates = [],
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  limit = 12,
}: {
  templates?: unknown[];
  currentPage?: number;
  totalPages?: number;
  totalItems?: number;
  limit?: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeCategory = (searchParams?.get("category") || "all")
    .toString()
    .toLowerCase();
  const activeSearch = (searchParams?.get("search") || "").toString();
  const activeTag = (searchParams?.get("tag") || "").toString();

  const [searchDraft, setSearchDraft] = useState(activeSearch);

  useEffect(() => {
    setSearchDraft(activeSearch);
  }, [activeSearch]);

  const setParams = (next: Record<string, string | null | undefined>) => {
    const params = new URLSearchParams(searchParams?.toString() || "");
    Object.entries(next).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    router.push(`${pathname}?${params.toString()}`);
  };

  const clearFilters = () => {
    const params = new URLSearchParams(searchParams?.toString() || "");
    ["category", "search", "tag", "page"].forEach((k) => params.delete(k));
    router.push(`${pathname}?${params.toString()}`);
  };

  const activeCategoryLabel =
    CATEGORIES.find((c) => c.value === activeCategory)?.label ||
    "All templates";

  const activeFilterPills = useMemo(() => {
    const pills: { key: string; label: string; onRemove: () => void }[] = [];
    if (activeCategory && activeCategory !== "all") {
      pills.push({
        key: "category",
        label: activeCategoryLabel,
        onRemove: () => setParams({ category: null, page: "1" }),
      });
    }
    if (activeSearch) {
      pills.push({
        key: "search",
        label: `Search: ${activeSearch}`,
        onRemove: () => setParams({ search: null, page: "1" }),
      });
    }
    if (activeTag) {
      pills.push({
        key: "tag",
        label: `Tag: ${activeTag}`,
        onRemove: () => setParams({ tag: null, page: "1" }),
      });
    }
    return pills;
  }, [
    activeCategory,
    activeCategoryLabel,
    activeSearch,
    activeTag,
    searchParams,
  ]);

  const onPreviewTemplate = (template: WebsiteTemplate) => {
    if (
      template?.templateSource === "github" &&
      template?.additionalData?.previewUrl
    ) {
      window.open(
        template.additionalData.previewUrl,
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }
    if (template?.slug) {
      window.open(
        `https://dashboard.chatb.app/website/template/${template.slug}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  return (
    <main className="pb-16">
      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="mb-7">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Website templates
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Choose a design, preview it, and launch faster with ChatB.
          </p>
        </div>

        <div className="grid ">
          <section>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-muted-foreground">
                {totalItems > 0 ? (
                  <>
                    <span className="font-semibold text-foreground">
                      {totalItems}
                    </span>{" "}
                    templates
                  </>
                ) : (
                  <>Templates</>
                )}
                {activeFilterPills.length ? (
                  <span className="ml-2">• Filters applied</span>
                ) : null}
              </div>

              {activeFilterPills.length ? (
                <div className="flex flex-wrap gap-2">
                  {activeFilterPills.map((pill) => (
                    <button
                      key={pill.key}
                      type="button"
                      onClick={pill.onRemove}
                      className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
                      title="Remove filter"
                    >
                      {pill.label}
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {templates.length === 0 ? (
              <div className="glass-card p-10 text-center text-sm text-muted-foreground">
                No templates found.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {templates.map((rawTemplate, idx) => {
                  const template =
                    rawTemplate && typeof rawTemplate === "object"
                      ? (rawTemplate as WebsiteTemplate)
                      : ({} as WebsiteTemplate);

                  const templateId =
                    template?._id || template?.id || String(idx);
                  const title = template?.name || "Untitled template";
                  const imageUrl = template?.previewImage || "";
                  const category = template?.category || "";
                  const description = (template?.description || "").trim();
                  const tags = Array.isArray(template?.tags)
                    ? template.tags
                    : [];

                  return (
                    <div
                      key={templateId}
                      className="group glass-card overflow-hidden"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-card/40">
                        {imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={imageUrl}
                            alt={title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                            No preview
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <div className="min-w-0">
                            <div className="truncate text-base font-semibold text-white">
                              {title}
                            </div>
                            {/* {category ? (
                              <div className="mt-0.5 text-xs text-white/75">
                                {category}
                              </div>
                            ) : null} */}
                          </div>
                          <button
                            type="button"
                            onClick={() => onPreviewTemplate(template)}
                            disabled={
                              !template?.slug &&
                              !template?.additionalData?.previewUrl
                            }
                            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            <Eye className="h-4 w-4" />
                            Preview
                          </button>
                          <button
                            type="button"
                            onClick={()=>window.open("https://dashboard.chatb.app/website", "_blank")}
                            className="rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground opacity-60"
                            title="Hook this up to setup_website_template when ready"
                          >
                            Use template
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-10">
              <TemplatesPagination
                totalPages={totalPages}
                currentPage={currentPage}
                limit={limit}
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
