import { redirect } from "next/navigation";
import MobSearch from "../mob/components/search/mobSearch";

const SearchPage = async ({
  pageDetails,
  viewMode,
  baseUrl = "",
  logo = "",
  fixedSections,
}) => {
  // Server-side redirect for non-mobile views
  if (viewMode !== "mobile") {
    redirect(`${baseUrl}/`);
  }

  return viewMode === "mobile" ? (
    <MobSearch
      pageDetails={pageDetails}
      fixedSections={fixedSections}
      baseUrl={baseUrl}
      logo={logo}
    />
  ) : (
    <div className="bg-white flex justify-center items-center min-h-screen">
      <p className="text-gray-600">This Page Only Available For Mobile View</p>
    </div>
  );
};

export default SearchPage;
