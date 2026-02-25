"use client";
import Link from "next/link";

const Footer = ({ fixedSections = {}, viewMode = "both", baseUrl = "" }) => {
  const { section = {} } = fixedSections;
  const footerData = section?.footerSection || {};

  const footerValues = footerData.values || [];

  const getItems = (prefix) =>
    footerValues.filter((item) => item.key.startsWith(prefix));
  // Grouped items
  const quickLinks = getItems("Quick Links");

  const shouldShow = (sectionViewMode) => {
    return (
      viewMode === "both" ||
      sectionViewMode === "both" ||
      viewMode === sectionViewMode
    );
  };

  if (!shouldShow(footerData?.viewMode || "both")) return null;

  const renderLinkItem = (item, index) => {
    return (
      <div
        key={`${item.key}-${index}`}
        className="flex items-center group relative"
      >
        <Link
          href={`${baseUrl}${item?.url || "#"}`}
          className="block text-gray-400 hover:text-white transition-colors duration-300"
        >
          {item.value}
        </Link>
      </div>
    );
  };

  return (
    <>
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © 2025 Colaber. All rights reserved.
              </p>
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <div className="flex space-x-2 pe-20">
                  {quickLinks.map((link, index) => renderLinkItem(link, index))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
