"use client";
import { useRouter } from "next/navigation";
import MobAccount from "../mob/components/account/mobAccount";
import { useEffect } from "react";

const AccountPage = ({
  pageDetails,
  updateWebsitePage,
  viewMode,
  isEditMode = false,
  baseUrl = "",
  logo = "",
  fixedSections,
}) => {
  const router = useRouter();
  useEffect(() => {
    if(isEditMode) return ;
    if (viewMode !== "mobile") {
      router.push(`${baseUrl}/`);
    }
  }, [viewMode]);

  return viewMode == "mobile" ? (
    <MobAccount
      pageDetails={pageDetails}
      fixedSections={fixedSections}
      isEditMode={isEditMode}
      viewMode={viewMode}
      updateWebsitePage={updateWebsitePage}
      baseUrl={baseUrl}
      logo={logo}
    />
  ) : (
    <>
      <div className="bg-white flex justify-center items-center">
        <p>This Page Only Available For Mobile View</p>
      </div>
    </>
  );
};

export default AccountPage;
