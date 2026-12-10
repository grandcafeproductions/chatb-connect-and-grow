import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ProductCard } from "../../components/home/productCard";
import AlertModal from "@/components/ui/modal/alertModal";
import { useCart } from "@/components/businessProfileTemplate/context/v1CartContext";

const MobFeaturedProducts = ({ data, baseUrl = "", pageDetails, products }) => {
  const { cart, addToCart, removeFromCart, updateCartItem } = useCart();
  const router = useRouter();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const productsConnectionSection = pageDetails?.sections?.find(
    (sec) => sec.name == "Products Connection"
  );

  const catalogueSlug =
    productsConnectionSection?.values?.find(
      (item) => item?.key === "catalogueSlug"
    )?.value || "";

  const onTabChange = (tab) => {
    router.push(`${baseUrl}${tab}`);
  };

  const onBuyNow = ({
    item,
    quantity = 1,
    selectedPackage = null,
    selectedVariant = null,
    catalogueType = "product",
  }) => {
    let itemDetails = {
      ...item,
      quantity,
      selectedVariant: selectedVariant,
      selectedPackage: selectedPackage,
      itemType: catalogueType,
      addedAt: Date.now(),
    };
    localStorage.setItem("webOrderItemData", JSON.stringify(itemDetails));
    router.push(`${baseUrl}/chat?source=direct_buy`);
  };

  const handleSendEnquiryRequest = (
    item,
    enquiryMode = "webOrderSendEnquiryRequestItemData"
  ) => {
    localStorage.setItem(
      enquiryMode || "webOrderSendEnquiryRequestItemData",
      JSON.stringify(item)
    );
    if (enquiryMode == "webOrderSendEnquiryRequestItemData") {
      sessionStorage.removeItem("webOrderSendEnquiryRequestItemWithPriceData");
      localStorage.removeItem("webOrderSendEnquiryRequestItemWithPriceData");
    } else {
      sessionStorage.removeItem("webOrderSendEnquiryRequestItemData");
      localStorage.removeItem("webOrderSendEnquiryRequestItemData");
    }
    router.push(`${baseUrl}/chat?source=send_enquiry_request`);
  };

  const title =
    data?.values?.find((item) => item?.key === "Title")?.value || "";

  return (
    <>
      {/* Featured Products */}
      {products?.length > 0 && (
        <div className="px-4 mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">{title || ""}</h3>
            <button
              onClick={() =>
                onTabChange(`/products?catalogue=${catalogueSlug}`)
              }
              className="flex items-center text-blue-600 text-sm font-medium"
            >
              View All
              <ChevronRight className="h-4 w-4 ml-1" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {products.slice(0, 6).map((product) => (
              <ProductCard
                key={product?._id}
                cart={cart}
                product={product}
                onAddToCart={addToCart}
                onUpdateQuantity={updateCartItem}
                onRemoveFromCart={removeFromCart}
                onBuyNow={onBuyNow}
                handleSendEnquiryRequest={handleSendEnquiryRequest}
                baseUrl={baseUrl}
              />
            ))}
          </div>
        </div>
      )}

      <AlertModal setSnackbar={setSnackbar} snackbar={snackbar} />
    </>
  );
};

export default MobFeaturedProducts;
