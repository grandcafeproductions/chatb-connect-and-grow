import { useState } from "react";
import { X, MapPin, CreditCard, Banknote, Smartphone, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
// import { toast } from "sonner";

const getCartItemUnitPrice = (item) => {
  if (item?.selectedVariant) {
    return (
      item?.selectedVariant?.salePrice ||
      item?.selectedVariant?.basePrice ||
      0
    );
  }

  if (item?.selectedPackage) {
    const basePrice = item?.selectedPackage?.price || 0;
    const discountPercentage = item?.selectedPackage?.discountPercentage || 0;
    return basePrice * (1 - discountPercentage / 100);
  }

  return item?.pricing?.salePrice || item?.pricing?.basePrice || item?.price || 0;
};

const CheckoutModal = ({
  primaryColor = "#f34a16",
}) => {
  const { isCheckoutOpen, setCheckoutOpen, items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState("address");
  const [address, setAddress] = useState({ name: "", phone: "", street: "", city: "" });
  const [paymentMethod, setPaymentMethod] = useState("upi");

  if (!isCheckoutOpen) return null;

  const deliveryFee = totalPrice >= 299 ? 0 : 40;
  const taxes = Math.round(totalPrice * 0.05);
  const grandTotal = totalPrice + deliveryFee + taxes;

  const handlePlaceOrder = () => {
    setStep("success");
    // toast.success("Order placed successfully! 🎉");
    setTimeout(() => {
      clearCart();
      setCheckoutOpen(false);
      setStep("address");
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={() => { setCheckoutOpen(false); setStep("address"); }} />
      <div className="relative w-full max-w-lg rounded-2xl bg-card shadow-2xl animate-slide-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="text-lg font-display font-bold">
            {step === "address" && "Delivery Address"}
            {step === "payment" && "Payment Method"}
            {step === "success" && "Order Confirmed!"}
          </h2>
          <button type="button" onClick={() => { setCheckoutOpen(false); setStep("address"); }} className="rounded-full p-1 hover:bg-muted"><X className="h-5 w-5" /></button>
        </div>

        <div className="p-4">
          {step === "address" && (
            <div className="space-y-3">
              <div
                className="flex items-center gap-2 rounded-lg p-3 text-sm"
                style={{
                  backgroundColor: `${primaryColor}0d`,
                  color: primaryColor,
                }}
              >
                <MapPin className="h-4 w-4" />
                <span>Enter your delivery address</span>
              </div>
              <input placeholder="Full Name" value={address.name} onChange={e => setAddress({ ...address, name: e.target.value })} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none" />
              <input placeholder="Phone Number" value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none" />
              <input placeholder="Street Address" value={address.street} onChange={e => setAddress({ ...address, street: e.target.value })} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none" />
              <input placeholder="City" value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none" />
              <button
                type="button"
                onClick={() => setStep("payment")}
                disabled={!address.name || !address.phone || !address.street}
                style={{ backgroundColor: primaryColor }}
                className="w-full rounded-lg py-3 font-semibold text-primary-foreground disabled:opacity-50"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {step === "payment" && (
            <div className="space-y-3">
              {[
                { id: "upi", label: "UPI / Google Pay", icon: Smartphone, extra: "Get ₹100 cashback!" },
                { id: "card", label: "Credit / Debit Card", icon: CreditCard, extra: "" },
                { id: "cod", label: "Cash on Delivery", icon: Banknote, extra: "" },
              ].map(pm => (
                <button
                  type="button"
                  key={pm.id}
                  onClick={() => setPaymentMethod(pm.id)}
                  style={
                    paymentMethod === pm.id
                      ? {
                          borderColor: primaryColor,
                          backgroundColor: `${primaryColor}0d`,
                        }
                      : undefined
                  }
                  className={`flex w-full items-center gap-3 rounded-lg border-2 p-3 text-left transition-all ${paymentMethod === pm.id ? "" : "border-border"}`}
                >
                  <pm.icon
                    className={`h-5 w-5 ${paymentMethod === pm.id ? "" : "text-muted-foreground"}`}
                    style={paymentMethod === pm.id ? { color: primaryColor } : undefined}
                  />
                  <div>
                    <p className="text-sm font-semibold">{pm.label}</p>
                    {pm.extra && <p className="text-xs text-success">{pm.extra}</p>}
                  </div>
                </button>
              ))}

              <div className="mt-4 rounded-lg bg-muted p-3 space-y-1">
                <div className="flex justify-between text-sm"><span>Items ({items.length})</span><span>₹{items.reduce((sum, item) => sum + getCartItemUnitPrice(item) * (item?.quantity || 0), 0)}</span></div>
                <div className="flex justify-between text-sm"><span>Delivery</span><span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span></div>
                <div className="flex justify-between text-sm"><span>Taxes</span><span>₹{taxes}</span></div>
                <div className="flex justify-between font-bold border-t border-border pt-1"><span>Total</span><span>₹{grandTotal}</span></div>
              </div>

              <button
                type="button"
                onClick={handlePlaceOrder}
                style={{ backgroundColor: primaryColor }}
                className="w-full rounded-lg py-3 font-semibold text-primary-foreground"
              >
                Place Order · ₹{grandTotal}
              </button>
            </div>
          )}

          {step === "success" && (
            <div className="flex flex-col items-center py-8 text-center">
              <CheckCircle2 className="h-20 w-20 text-success animate-pulse-scale" />
              <h3 className="mt-4 text-xl font-display font-bold">Order Placed! 🎉</h3>
              <p className="mt-2 text-sm text-muted-foreground">Your food is being prepared. Estimated delivery in 25-35 mins.</p>
              <p className="mt-1 text-xs text-muted-foreground">Order ID: #FB{Date.now().toString().slice(-6)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
