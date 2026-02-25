import MobFooter from "../mobFooter";
import Header from "../header";
import { getBusinessProfileWebsiteProductServicesCataloguesApi } from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";
import Link from "next/link";

const fetchCatalogue = async (accountTypeId) => {
  try {
    const response =
      await getBusinessProfileWebsiteProductServicesCataloguesApi({
        accountTypeId: accountTypeId,
      });
    return response.data || [];
  } catch (error) {
    console.error("Error fetching catalogue:", error);
    return [];
  }
};

const MobSearch = async ({
  pageDetails,
  baseUrl = "",
  logo = "",
  fixedSections,
}) => {
  const catalogue = await fetchCatalogue(pageDetails?.accountTypeId);

  return (
    <>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header
          logo={logo}
          title={"Categories"}
          showBack={true}
          showSearch={false}
          baseUrl={baseUrl}
        />

        <div className="">
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <div className="grid grid-cols-1 gap-4">
              {catalogue?.length === 0 ? (
                <div className="col-span-full flex justify-center items-center h-40">
                  <span className="text-gray-500">No categories found</span>
                </div>
              ) : (
                catalogue?.map((category) => (
                  <Link
                    href={`${baseUrl}/products?catalogue=${
                      category?.slug || ""
                    }`}
                    key={category?._id}
                    className="flex gap-3 items-center text-center p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
                  >
                    <img
                      src={category?.image || ""}
                      alt={category?.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <span className="text-sm font-medium text-gray-900">
                      {category?.name}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>

        {fixedSections?.section?.mobFooterSection && (
          <MobFooter
            fixedSections={fixedSections}
            baseUrl={baseUrl}
            logo={logo}
          />
        )}
      </div>
    </>
  );
};

export default MobSearch;
