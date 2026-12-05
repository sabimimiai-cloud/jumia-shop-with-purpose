import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { PRODUCTS_BY_ID } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

export const CartView: React.FC = () => {
  const {
    cart,
    cartCount,
    cartTotal,
    updateCartQty,
    removeFromCart,
    clearCart,
    navigate,
    profile,
  } = useStore();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState(profile.displayName || '');
  const [deliveryCity, setDeliveryCity] = useState('Lagos');
  const [orderCompleted, setOrderCompleted] = useState<{
    ref: string;
    total: number;
    count: number;
    name: string;
    city: string;
  } | null>(null);

  const handleSimulatedCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `SIM-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCompleted({
      ref,
      total: cartTotal,
      count: cartCount,
      name: customerName.trim() || 'Shopper',
      city: deliveryCity,
    });
    clearCart();
    setCheckoutOpen(false);
  };

  if (orderCompleted) {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-black/[0.08] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Simulated Order Summary
            </p>
            <h1 className="font-display text-2xl font-bold text-[#222222] mt-1">
              Simulation Reference #{orderCompleted.ref}
            </h1>
            <p className="text-sm text-[#777777] mt-1">
              Recorded locally for {orderCompleted.name} ({orderCompleted.city}) · {orderCompleted.count}{' '}
              {orderCompleted.count === 1 ? 'item' : 'items'}.
            </p>
          </div>
        </div>

        <div className="bg-[#F5F5F5] rounded-xl p-4 flex items-center justify-between">
          <span className="text-sm font-medium text-[#777777]">Simulated Subtotal</span>
          <span className="font-mono text-xl font-bold text-[#222222] tabular-nums">
            {formatNaira(orderCompleted.total)}
          </span>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 leading-relaxed">
          <strong>Prototype Disclosure:</strong> No real payment was processed, no JumiaPay transaction occurred, and no real Jumia order was placed. This is an independent concept demonstration.
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setOrderCompleted(null);
              navigate('home');
            }}
            className="px-5 py-2.5 bg-[#F68B1E] text-white text-sm font-semibold rounded-lg cursor-pointer"
          >
            Return to Home
          </button>
          <button
            type="button"
            onClick={() => {
              setOrderCompleted(null);
              navigate('discover');
            }}
            className="px-5 py-2.5 bg-[#F5F5F5] text-[#222222] text-sm font-semibold rounded-lg cursor-pointer"
          >
            Continue Exploring
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-black/[0.08]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F68B1E] mb-1">
            Simulated Cart
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
            Shopping Cart ({cartCount})
          </h1>
          <p className="text-sm text-[#777777] mt-1">
            Review items before simulating checkout, or return to Discover to keep shopping.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('discover')}
          className="text-sm font-semibold text-[#F68B1E] hover:underline cursor-pointer self-start sm:self-auto"
        >
          Continue shopping →
        </button>
      </div>

      {/* Clear Prototype Disclosure */}
      <div className="bg-[#F5F5F5] border border-black/[0.08] rounded-xl p-4 flex items-start gap-2.5 text-xs text-[#222222]">
        <AlertCircle className="w-4 h-4 text-[#F68B1E] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Prototype Notice:</strong> This shopping cart uses illustrative demonstration prices and a simulated checkout flow. It does not process real payments or place actual Jumia orders.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="bg-[#F5F5F5] rounded-2xl p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-white border border-black/[0.08] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-6 h-6 text-[#F68B1E]" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#222222]">
              Your cart is currently empty
            </h2>
            <p className="text-sm text-[#777777] mt-1 max-w-md mx-auto">
              Add products from Product Details or move items over from one of your Shopping Plans.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('discover')}
              className="px-5 py-2.5 bg-[#F68B1E] text-white text-sm font-semibold rounded-lg cursor-pointer"
            >
              Discover Products
            </button>
            <button
              type="button"
              onClick={() => navigate('my-plans')}
              className="px-5 py-2.5 bg-white border border-black/15 text-[#222222] text-sm font-semibold rounded-lg cursor-pointer"
            >
              Open My Plans
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-3">
            {cart.map((item) => {
              const product = PRODUCTS_BY_ID[item.productId];
              if (!product) return null;
              const subtotal = product.demonstrationPrice * item.quantity;

              return (
                <div
                  key={product.id}
                  className="bg-white border border-black/[0.08] rounded-xl p-4 flex flex-col sm:flex-row gap-4"
                >
                  <button
                    type="button"
                    onClick={() => navigate('product-detail', { productId: product.id })}
                    className="w-full sm:w-28 aspect-[4/3] rounded-lg overflow-hidden shrink-0 cursor-pointer"
                  >
                    <ProductVisual
                      visualKey={product.visualKey}
                      title={product.name}
                      className="w-full h-full"
                    />
                  </button>

                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#777777]">
                          {product.category}
                        </p>
                        <button
                          type="button"
                          onClick={() => navigate('product-detail', { productId: product.id })}
                          className="text-left font-display text-base font-bold text-[#222222] hover:text-[#F68B1E] mt-0.5 cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <p className="text-xs text-[#777777] mt-0.5">
                          Unit demo price:{' '}
                          <span className="font-mono tabular-nums">
                            {formatNaira(product.demonstrationPrice)}
                          </span>
                        </p>
                      </div>
                      <span className="font-mono text-base font-bold text-[#222222] tabular-nums shrink-0">
                        {formatNaira(subtotal)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-black/[0.06]">
                      <div className="inline-flex items-center border border-black/15 rounded-lg overflow-hidden">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${product.name}`}
                          onClick={() => updateCartQty(product.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center bg-[#F5F5F5] hover:bg-black/10 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center font-mono text-sm font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${product.name}`}
                          onClick={() => updateCartQty(product.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-[#F5F5F5] hover:bg-black/10 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cart Summary & Simulated Checkout */}
          <aside className="lg:col-span-4 bg-[#F5F5F5] border border-black/[0.08] rounded-2xl p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-[#222222]">
              Cart Summary
            </h2>

            <div className="bg-white border border-black/[0.08] rounded-xl p-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#777777]">Selected Items</span>
                <span className="font-mono font-semibold text-[#222222] tabular-nums">
                  {cartCount}
                </span>
              </div>
              <div className="pt-2.5 border-t border-black/[0.06] flex justify-between items-baseline">
                <span className="font-semibold text-[#222222]">Total Selected Cost</span>
                <span className="font-mono text-xl font-bold text-[#F68B1E] tabular-nums">
                  {formatNaira(cartTotal)}
                </span>
              </div>
              <p className="text-[11px] text-[#777777]">
                Delivery fees and taxes are not included in this prototype estimate.
              </p>
            </div>

            {!checkoutOpen ? (
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="w-full py-3 px-4 bg-[#F68B1E] hover:bg-[#E07810] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Simulate Checkout
              </button>
            ) : (
              <form onSubmit={handleSimulatedCheckout} className="space-y-3 pt-2 border-t border-black/[0.08]">
                <p className="text-xs font-semibold text-[#222222]">
                  Simulated Order Details
                </p>
                <div>
                  <label htmlFor="sim-name" className="block text-xs text-[#777777] mb-1">
                    Recipient Name
                  </label>
                  <input
                    id="sim-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-black/15 rounded-lg outline-none focus:border-[#F68B1E]"
                  />
                </div>
                <div>
                  <label htmlFor="sim-city" className="block text-xs text-[#777777] mb-1">
                    City / Area
                  </label>
                  <select
                    id="sim-city"
                    value={deliveryCity}
                    onChange={(e) => setDeliveryCity(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-black/15 rounded-lg outline-none focus:border-[#F68B1E]"
                  >
                    <option value="Lagos">Lagos</option>
                    <option value="Abuja">Abuja</option>
                    <option value="Port Harcourt">Port Harcourt</option>
                    <option value="Ibadan">Ibadan</option>
                    <option value="Kano">Kano</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-[#222222] hover:bg-black text-white text-sm font-semibold rounded-lg cursor-pointer"
                >
                  Confirm Simulated Order
                </button>
              </form>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
