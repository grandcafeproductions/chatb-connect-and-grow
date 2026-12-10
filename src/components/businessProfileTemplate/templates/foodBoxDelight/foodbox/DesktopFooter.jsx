import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const isExternalUrl = (url = "") =>
  url.startsWith("http") || url.startsWith("mailto:") || url.startsWith("tel:");

const DesktopFooter = ({
  fixedSections = {},
  baseUrl = "",
  primaryColor = "#f34a16",
  secondaryColor = "#ffb300",
  viewMode = "both",
  logo = "",
}) => {
  const footerValues = fixedSections?.section?.footerSection?.values || [];

  const getFooterItem = (key) =>
    footerValues.find((item) => item.key === key) || {};

  const logoText1Item = getFooterItem("Logo text 1");
  const logoText2Item = getFooterItem("Logo text 2");
  const logoText1Color = getFooterItem("Logo text 1 Color").value || primaryColor;
  const logoText2Color = getFooterItem("Logo text 2 Color").value || secondaryColor;
  const description = getFooterItem("description").value || "";
  const footerLinks = footerValues.filter((item) => item.key === "item");
  const phoneItem = getFooterItem("phone number");
  const emailItem = getFooterItem("email");
  const locationItem = getFooterItem("location");
  const footerLogo = getFooterItem("logo 2").value || "";
  const logoUrl = logoText1Item.url || logoText2Item.url || `${baseUrl}/`;
  const desktopVisibilityClass =
    viewMode === "desktop"
      ? "block"
      : viewMode === "mobile"
        ? "hidden"
        : "hidden lg:block";

  return (
    <footer className={`${desktopVisibilityClass} border-t border-border bg-card`}>
      <div className="container mx-auto py-10">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <Link href={logoUrl} className="flex items-center gap-2">
                {logo ? <img src={logo} alt="Footer logo" className="h-10 w-10 object-contain" /> : null}
                <div className="flex items-center gap-1">
                  <span style={{ color: logoText1Color }} className="text-2xl font-display font-bold">
                    {logoText1Item.value || "Food"}
                  </span>
                  <span style={{ color: logoText2Color }} className="text-2xl font-display font-bold">
                    {logoText2Item.value || "BOX"}
                  </span>
                </div>
              </Link>

              {description ? (
                <p className="mt-3 text-sm text-muted-foreground">{description}</p>
              ) : null}

              {footerLogo ? (
                <img src={footerLogo} alt="Footer secondary logo" className="mt-3 h-10 w-auto object-contain" />
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              {locationItem.value ? (
                <a href={locationItem.url || "#"} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-foreground">
                  <MapPin className="h-4 w-4" style={{ color: primaryColor }} />
                  <span>{locationItem.value}</span>
                </a>
              ) : null}
              {phoneItem.value ? (
                <a href={phoneItem.url || `tel:${phoneItem.value}`} className="flex items-center gap-2 hover:text-foreground">
                  <Phone className="h-4 w-4" style={{ color: primaryColor }} />
                  <span>{phoneItem.value}</span>
                </a>
              ) : null}
              {emailItem.value ? (
                <a href={emailItem.url || `mailto:${emailItem.value}`} className="flex items-center gap-2 hover:text-foreground">
                  <Mail className="h-4 w-4" style={{ color: primaryColor }} />
                  <span>{emailItem.value}</span>
                </a>
              ) : null}
            </div>
          </div>

          {footerLinks.length > 0 ? (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-5 text-sm text-muted-foreground">
              {footerLinks.map((item, index) => {
                const href = item.url || "#";
                const label = item.value || item.label || `Link ${index + 1}`;

                if (isExternalUrl(href)) {
                  return (
                    <a key={`${label}-${index}`} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="hover:text-foreground">
                      {label}
                    </a>
                  );
                }

                return (
                  <Link key={`${label}-${index}`} href={`${baseUrl}${href}`} className="hover:text-foreground">
                    {label}
                  </Link>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
};

export default DesktopFooter;
