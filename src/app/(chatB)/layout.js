import { Suspense, cache } from "react";
import { getPublishedWebsitePageApi } from "@/api/businessWebsite/websitePage/websitePageApi";
import ChatWidgetLayout from "@/components/website/widget/chatWidget/chatWidgetLayout";
import ChatWidgetVisibility from "@/components/website/widget/ChatWidgetVisibility";

const getHomePageData = cache(async () => {
  try {
    const response = await getPublishedWebsitePageApi({
      customRoute: "/",
      callingPage: "home",
      subdomain: "https://www.chatb.app",
    });

    if (response.message === "success" && response.websitePage) {
      return { ...response };
    }
    return null;
  } catch (error) {
    console.error("Error fetching home page data:", error);
    return null;
  }
});

export default async function RootLayout({ children }) {
  const pageDetailsData = await getHomePageData();
  const installedWidgets = pageDetailsData?.installedWidgets;
  const chatWidget = installedWidgets?.find((w) => w.type === "chatWidget");

  return (
    <>
      {children}
      <div className="text-black">
        <ChatWidgetVisibility>
          <Suspense fallback={null}>
            <ChatWidgetLayout widgetData={chatWidget} />
          </Suspense>
        </ChatWidgetVisibility>
      </div>
    </>
  );
}
