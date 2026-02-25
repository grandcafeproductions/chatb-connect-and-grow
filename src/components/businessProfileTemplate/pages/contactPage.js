import React, { useState } from "react";
import AlertModal from "@/components/ui/modal/alertModal";
import Header from "../header/header";
import Footer from "../footer/footer";
import ContactUsHeader from "../sections/contact/contactUsHeader";
import Card from "../sections/contact/card";
import ContactForm from "../sections/contact/contactForm";
import MobHeader from "../mob/components/header";
import MobFooter from "../mob/components/mobFooter";

const ContactPage = ({
  pageDetails,
  updateWebsitePage,
  viewMode,
  isEditMode = false,
  baseUrl = "",
  logo = "",
  fixedSections,
}) => {
  const colorPalette = pageDetails?.colorPalette || {};
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const sections =
    pageDetails?.sections
      ?.filter(
        (section) =>
          section?.viewMode === "both" || section?.viewMode === viewMode
      )
      ?.sort((a, b) => a.indexPosition - b.indexPosition) || [];

  const contactUsHeaderSections = sections.filter(
    (s) => s.name === "Contact Us Header" && s.status !== "hide"
  );
  const cardSections = sections.filter(
    (s) => s.name === "Card" && s.status !== "hide"
  );

  const logoText =
    fixedSections?.section?.headerSection?.values?.find(
      (item) => item.key === "Logo text"
    )?.value || "";

  return (
    <div className="min-h-screen">
      {fixedSections?.section?.headerSection && (
        <>
          {viewMode == "mobile" ? (
            <MobHeader
              logo={logo}
              title={logoText}
              showSearch={true}
              baseUrl={baseUrl}
            />
          ) : (
            <Header
              fixedSections={fixedSections}
              isEditMode={isEditMode}
              viewMode={viewMode}
              //   setSearchQuery={setSearchQuery}
              //   searchQuery={searchQuery}
              colorPalette={colorPalette}
              updateWebsitePage={updateWebsitePage}
              baseUrl={baseUrl}
              logo={logo}
              pageDetails={pageDetails}
            />
          )}
        </>
      )}

      <main
        className={`max-w-7xl mx-auto ${
          viewMode === "mobile" ? "px-4" : "sm:px-6 lg:px-8"
        } py-8`}
      >
        <div className="relative">
          {contactUsHeaderSections.map((section) => {
            const Component = ContactUsHeader;
            if (!Component) return null;

            return (
              <div key={section._id} className="relative">
                <Component
                  data={section}
                  isEditMode={isEditMode}
                  viewMode={viewMode}
                  colorPalette={colorPalette}
                  updateWebsitePage={updateWebsitePage}
                />
              </div>
            );
          })}
        </div>

        <div
          className={`grid ${
            viewMode === "mobile" ? "grid-cols-1" : "grid-cols-3"
          } gap-8 mb-12 relative`}
        >
          {cardSections.map((section) => {
            const Component = Card;
            if (!Component) return null;

            return (
              <div key={section._id} className="relative">
                <Component
                  data={section}
                  isEditMode={isEditMode}
                  viewMode={viewMode}
                  colorPalette={colorPalette}
                  updateWebsitePage={updateWebsitePage}
                />
              </div>
            );
          })}
        </div>

        <ContactForm viewMode={viewMode} />
      </main>

      {fixedSections?.section?.footerSection && (
        <>
          {viewMode == "mobile" ? (
            <MobFooter
              fixedSections={fixedSections}
              isEditMode={isEditMode}
              viewMode={viewMode}
              colorPalette={colorPalette}
              updateWebsitePage={updateWebsitePage}
              baseUrl={baseUrl}
              logo={logo}
            />
          ) : (
            <Footer
              fixedSections={fixedSections}
              isEditMode={isEditMode}
              viewMode={viewMode}
              colorPalette={colorPalette}
              updateWebsitePage={updateWebsitePage}
              baseUrl={baseUrl}
              logo={logo}
            />
          )}
        </>
      )}
      <AlertModal setSnackbar={setSnackbar} snackbar={snackbar} />
    </div>
  );
};

export default ContactPage;
