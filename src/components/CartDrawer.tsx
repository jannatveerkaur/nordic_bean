import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

const CartDrawer = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm" onClick={closeCart} />

      {/* Drawer */}
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md animate-slide-in-right flex-col bg-background shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="font-heading text-lg font-semibold">Your Cart</h2>
          <button onClick={closeCart} className="text-muted-foreground transition-colors hover:text-foreground">
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-muted-foreground">
            <ShoppingBag size={40} strokeWidth={1} />
            <p className="font-body text-sm">Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 border-b border-border py-4 last:border-0">
                  <img src={item.image} alt={item.name} className="h-20 w-20 rounded object-cover" />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="font-body text-sm font-medium text-foreground">{item.name}</p>
                      <p className="font-body text-sm text-muted-foreground">${item.price}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded border border-border text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-body text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded border border-border text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto font-body text-xs text-muted-foreground underline transition-colors hover:text-foreground"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border px-6 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-body text-sm text-muted-foreground">Subtotal</span>
                <span className="font-heading text-lg font-semibold">${totalPrice.toFixed(2)}</span>
              </div>
              <button className="w-full rounded bg-foreground py-3 font-body text-sm font-medium uppercase tracking-widest text-background transition-opacity hover:opacity-90">
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
