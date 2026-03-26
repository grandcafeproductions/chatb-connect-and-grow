import { getWebsiteTemplatesApi } from "@/api/businessWebsite/websiteTemplate/websiteTemplateApi";
import TemplateGallery from "@/components/website/selecteTemplate/templateGallery";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

type SearchParams = Record<string, string | string[] | undefined>;

const toPositiveInt = (value: unknown, fallback: number) => {
  const n = Number(Array.isArray(value) ? value[0] : value);
  if (!Number.isFinite(n)) return fallback;
  const i = Math.floor(n);
  return i > 0 ? i : fallback;
};

const asRecord = (value: unknown): Record<string, unknown> => {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
};

const normalizeTemplatesResponse = (response: unknown) => {
  const r = asRecord(response);
  const templatesRaw =
    r["websiteTemplate"] ||
    r["websiteTemplates"] ||
    r["templates"] ||
    r["items"] ||
    r["data"] ||
    r["result"] ||
    [];

  const templates = Array.isArray(templatesRaw) ? templatesRaw : [];
  const pagination = asRecord(r["pagination"]);
  const totalPagesRaw =
    pagination["totalPages"] ||
    pagination["pages"] ||
    r["pagesCount"] ||
    r["totalPages"] ||
    r["size"] ||
    1;

  const totalPages = Math.max(1, toPositiveInt(totalPagesRaw, 1));

  const totalItemsRaw =
    pagination["totalItems"] || r["totalItems"] || r["count"] || templates.length;

  const totalItems = Math.max(0, Number(totalItemsRaw) || 0);

  return { templates, totalPages, totalItems };
};

export default async function Page({
  searchParams,
}: {
  searchParams?: SearchParams | Promise<SearchParams>;
}) {
  const sp = (await searchParams) || ({} as SearchParams);
  const page = toPositiveInt(sp.page, 1);
  const limit = toPositiveInt(sp.limit, 24);
  const categoryRaw = Array.isArray(sp.category) ? sp.category[0] : sp.category;
  const category = (categoryRaw || "").toString().trim().toLowerCase();
  const search = Array.isArray(sp.search) ? sp.search[0] : sp.search;
  const tagRaw = Array.isArray(sp.tag) ? sp.tag[0] : sp.tag;
  const tag = (tagRaw || "").toString().trim();

  try {
    const response = await getWebsiteTemplatesApi(
      {
        page,
        limit,
        category: category || undefined,
        search: search || undefined,
        tag: tag || undefined,
      },
      { public: true }
    );

    const { templates, totalPages, totalItems } = normalizeTemplatesResponse(response);

    const currentPage = Math.min(page, totalPages);

    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20">
          <TemplateGallery
            templates={templates}
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            limit={limit}
          />
        </div>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error("Failed to load website templates:", error);
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20 px-4">
          <div className="mx-auto w-full max-w-lg rounded-2xl border border-border/60 bg-card/60 p-6 text-center shadow-sm backdrop-blur">
            <h1 className="text-lg font-semibold text-foreground">
              Failed to load templates
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Please try again in a moment.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
}
