import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const CartDrawer = ({
  primaryColor = "#f34a16",
}) => {
  const { items, isCartOpen, setCartOpen, updateQuantity, removeItem, clearCart, totalPrice, totalItems, setCheckoutOpen } = useCart();

  if (!isCartOpen) return null;

  const deliveryFee = totalPrice >= 299 ? 0 : 40;
  const taxes = Math.round(totalPrice * 0.05);
  const grandTotal = totalPrice + deliveryFee + taxes;

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-card shadow-2xl animate-slide-in flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="flex items-center gap-2 text-lg font-display font-bold">
            <ShoppingBag className="h-5 w-5" style={{ color: primaryColor }} />
            Your Cart ({totalItems})
          </h2>
          <button type="button" onClick={() => setCartOpen(false)} className="rounded-full p-1 hover:bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
              <p className="mt-4 font-semibold">Your cart is empty</p>
              <p className="text-sm text-muted-foreground">Add some delicious food to get started!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(item => (
                <div key={item.cartItemId || item.id || item._id} className="flex gap-3 rounded-lg border border-border p-3">
                  <img src={item.image || item.images?.[0]} alt={item.name} className="h-16 w-16 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold truncate">{item.name}</h4>
                    <p className="text-sm font-bold" style={{ color: primaryColor }}>₹{item.price * item.quantity}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex items-center rounded-md bg-muted">
                        <button type="button" onClick={() => updateQuantity(item.cartItemId || item.id || item._id, item.quantity - 1)} className="p-1"><Minus className="h-3 w-3" /></button>
                        <span className="px-2 text-xs font-bold">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.cartItemId || item.id || item._id, item.quantity + 1)} className="p-1"><Plus className="h-3 w-3" /></button>
                      </div>
                      <button type="button" onClick={() => removeItem(item.cartItemId || item.id || item._id)} className="text-destructive"><Trash2 className="h-3 w-3" /></button>
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" onClick={clearCart} className="text-xs text-destructive hover:underline">Clear Cart</button>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-4 space-y-2">
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>₹{totalPrice}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Delivery</span><span className={deliveryFee === 0 ? "text-success font-semibold" : ""}>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Taxes</span><span>₹{taxes}</span></div>
            <div className="flex justify-between text-base font-bold border-t border-border pt-2"><span>Total</span><span>₹{grandTotal}</span></div>
            <button
              type="button"
              onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}
              style={{ backgroundColor: primaryColor }}
              className="w-full mt-2 rounded-lg py-3 text-center font-semibold text-primary-foreground transition-all hover:opacity-90"
            >
              Proceed to Checkout · ₹{grandTotal}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
