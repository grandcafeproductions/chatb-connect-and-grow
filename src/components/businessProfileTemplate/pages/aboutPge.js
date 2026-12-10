import Header from "../header/header";
import Footer from "../footer/footer";
import AboutUsHeader from "../sections/about/aboutUsHeader";
import OurStoryTitle from "../sections/about/ourStoryTitle";
import OurStoryDescription from "../sections/about/ourStoryDescription";
import Card from "../sections/about/card";
import JoinUsOnOurJourney from "../sections/about/joinUsOnOurJourney";
import MobHeader from "../mob/components/header";
import MobFooter from "../mob/components/mobFooter";

const AboutPage = ({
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
    (s) => s.name === "About Us Header" && s.status !== "hide"
  );
  const ourStoryTitleSections = sections.filter(
    (s) => s.name === "Our Story Title" && s.status !== "hide"
  );
  const ourStoryDescriptionSections = sections.filter(
    (s) => s.name === "Our Story Description" && s.status !== "hide"
  );
  const cardsSections = sections.filter(
    (s) => s.name === "Cards" && s.status !== "hide"
  );
  const joinUsOnOurJourneySections = sections.filter(
    (s) => s.name === "Join Us on Our Journey" && s.status !== "hide"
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
          viewMode === "mobile" ? "px-4" : "px-4 sm:px-6 lg:px-8"
        } py-8`}
      >
        <div className="relative">
          {headerSections.map((section) => {
            const Component = AboutUsHeader;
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

        <div className="mb-16">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className={`${viewMode === "mobile" ? "p-4" : "p-8 md:p-12"}`}>
              <div className="relative">
                {ourStoryTitleSections.map((section) => {
                  const Component = OurStoryTitle;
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
              <div className="relative">
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  {ourStoryDescriptionSections.map((section) => {
                    const Component = OurStoryDescription;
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
          </div>
        </div>

        <div
          className={`grid ${
            viewMode === "mobile" ? "grid-cols-1" : "grid-cols-2"
          } gap-8 mb-16`}
        >
          {" "}
          {cardsSections.map((section) => {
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

        {joinUsOnOurJourneySections.map((section) => {
          const Component = JoinUsOnOurJourney;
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

export default AboutPage;
