import { redirect } from "next/navigation";
import MobCart from "../mob/components/cart/mobCart";

const CartPage = ({
  pageDetails,
  updateWebsitePage,
  viewMode,
  isEditMode = false,
  baseUrl = "",
  logo = "",
  fixedSections,
}) => {
  if (viewMode !== "mobile") {
    redirect(`${baseUrl}/`);
  }

  return viewMode == "mobile" ? (
    <MobCart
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

export default CartPage;
