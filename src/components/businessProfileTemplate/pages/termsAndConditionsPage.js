"use client";
import Header from "../header/header";
import Footer from "../footer/footer";
import HeaderSection from "../sections/termsAndConditions/headerSection";
import NoticeSection from "../sections/termsAndConditions/noticeSection";
import ContentSection from "../sections/termsAndConditions/contentSection";
import MobHeader from "../mob/components/header";
import MobFooter from "../mob/components/mobFooter";

const TermsAndConditionsPage = ({
  pageDetails,
  updateWebsitePage,
  viewMode,
  isEditMode = false,
  baseUrl = "",
  logo = "",
  fixedSections,
}) => {
  const colorPalette = pageDetails?.colorPalette || {};

  const sections =
    pageDetails?.sections
      ?.filter(
        (section) =>
          section.viewMode === "both" || section.viewMode === viewMode
      )
      ?.sort((a, b) => a.indexPosition - b.indexPosition) || [];
  const headerSections = sections.filter(
    (s) => s.name === "Header" && s.status !== "hide"
  );
  const noticeSections = sections.filter(
    (s) => s.name === "Notice Section" && s.status !== "hide"
  );
  const contentSections = sections.filter(
    (s) => s.name === "Content" && s.status !== "hide"
  );
  const logoText =
    fixedSections?.section?.headerSection?.values?.find(
      (item) => item.key === "Logo text"
    )?.value || "";

  return (
    <div className="relative bg-gray-50">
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
          {headerSections.map((section) => {
            const Component = HeaderSection;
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
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="relative">
            {noticeSections.map((section) => {
              const Component = NoticeSection;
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

          <div className={`${viewMode === "mobile" ? "p-8" : "p-12"}`}>
            <div className="space-y-8 relative">
              {contentSections.map((section) => {
                const Component = ContentSection;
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
          </div>
        </div>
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
    </div>
  );
};

export default TermsAndConditionsPage;
