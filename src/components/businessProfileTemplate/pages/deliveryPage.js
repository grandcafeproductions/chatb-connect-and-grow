"use client";
import React from "react";
import MobFooter from "../mob/components/mobFooter";
import DeliveryAddressUI from "../mob/components/delivery/deliveryAddressUI";

const DeliveryPage = ({
  pageDetails,
  updateWebsitePage,
  viewMode,
  isEditMode = false,
  baseUrl = "",
  logo = "",
  fixedSections,
}) => {
  return viewMode == "mobile" ? (
    <div className="bg-white e-commerce-v2">
        <DeliveryAddressUI
          pageDetails={pageDetails}
          updateWebsitePage={updateWebsitePage}
          viewMode={viewMode}
          isEditMode={isEditMode}
          baseUrl={baseUrl}
          logo={logo}
          fixedSections={fixedSections}
        />
        {fixedSections?.section?.mobFooterSection && (
          <MobFooter
            fixedSections={fixedSections}
            isEditMode={isEditMode}
            viewMode={viewMode}
            baseUrl={baseUrl}
            logo={logo}
          />
        )}{" "}
    </div>
  ) : (
    <>
      <div className="bg-white flex justify-center items-center">
        <p>This Page Only Available For Mobile View</p>
      </div>
    </>
  );
};

export default DeliveryPage;
