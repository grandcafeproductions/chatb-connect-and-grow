"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const getPageNumbers = (totalPages: number, currentPage: number) => {
  const pages: Array<number | "..."> = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i += 1) pages.push(i);
    return pages;
  }

  pages.push(1);

  if (currentPage > 4) pages.push("...");

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  for (let i = start; i <= end; i += 1) pages.push(i);

  if (currentPage < totalPages - 3) pages.push("...");

  pages.push(totalPages);
  return pages;
};

export default function TemplatesPagination({
  totalPages = 1,
  currentPage = 1,
  limit,
}: {
  totalPages?: number;
  currentPage?: number;
  limit?: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const onPageChange = (page: number) => {
    const params = new URLSearchParams(searchParams?.toString() || "");
    params.set("page", String(page));
    if (limit) params.set("limit", String(limit));
    router.push(`${pathname}?${params.toString()}`);
  };

  if (totalPages <= 1) return null;

  const pages = getPageNumbers(totalPages, currentPage);

  return (
    <nav aria-label="Templates pagination" className="flex justify-center">
      <div className="inline-flex items-center gap-1 rounded-2xl border border-border/60 bg-card/40 p-1 backdrop-blur">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="rounded-xl px-3 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-card/60 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Prev
        </button>

        {pages.map((p, idx) =>
          p === "..." ? (
            <span key={`ellipsis-${idx}`} className="px-2 text-sm text-muted-foreground">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`min-w-10 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                p === currentPage
                  ? "bg-primary/15 border border-primary/30 text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-card/60"
              }`}
              aria-current={p === currentPage ? "page" : undefined}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="rounded-xl px-3 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-card/60 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </nav>
  );
}
