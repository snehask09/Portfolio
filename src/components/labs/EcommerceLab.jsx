import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Info,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import "./ProjectLabs.css";

const FREE_SHIPPING_THRESHOLD = 150;
const FLAT_SHIPPING_RATE = 12;

const SAMPLE_PRODUCTS = [
  {
    id: "luna-headphones",
    name: "Luna ANC Studio Headphones",
    category: "Audio",
    price: 149,
    description:
      "Over-ear wireless headphones tuned for deep clarity with soft memory-foam cushions and matte obsidian finish.",
    specs: [
      "Adaptive noise cancellation",
      "38-hour simulated battery spec",
      "USB-C fast charge & folded case",
    ],
    artwork: "headphones",
  },
  {
    id: "vesper-keyboard",
    name: "Vesper 75% Mechanical Keyboard",
    category: "Desk Setup",
    price: 129,
    description:
      "Compact aluminum wireless mechanical keyboard with tactile switches and soft lavender keycap glow.",
    specs: [
      "CNC-milled dark violet chassis",
      "Hot-swappable tactile switches",
      "Multi-device Bluetooth & wired mode",
    ],
    artwork: "keyboard",
  },
  {
    id: "nocturne-lamp",
    name: "Nocturne Halo Desk Lamp",
    category: "Desk Setup",
    price: 84,
    description:
      "Architectural desk lamp with stepless warm-to-cool dimming designed for focused late-night study sessions.",
    specs: [
      "Glare-free diffuser ring",
      "Touch dimmer (2700K – 5500K)",
      "Weighted brushed-aluminum base",
    ],
    artwork: "lamp",
  },
  {
    id: "aether-tumbler",
    name: "Aether Ceramic Travel Tumbler",
    category: "Accessories",
    price: 48,
    description:
      "Double-wall vacuum tumbler with a smooth ceramic interior liner and leak-resistant matte lavender lid.",
    specs: [
      "450 ml studio capacity",
      "Ceramic flavor-neutral lining",
      "Keeps drinks hot or chilled for hours",
    ],
    artwork: "tumbler",
  },
];

const CATEGORIES = ["All", "Audio", "Desk Setup", "Accessories"];

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

function ProductIllustration({ type, name }) {
  if (type === "headphones") {
    return (
      <svg
        className="ecom-product-svg"
        viewBox="0 0 320 200"
        fill="none"
        role="img"
        aria-label={`${name} illustration`}
      >
        <defs>
          <radialGradient id="ecomGlowA" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#d4b4e6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1b1128" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="320" height="200" fill="url(#ecomGlowA)" />
        <path
          d="M104 108 C104 64, 216 64, 216 108"
          stroke="#e5b5c9"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M114 104 C114 72, 206 72, 206 104"
          stroke="rgba(212,180,230,0.42)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="90"
          y="98"
          width="30"
          height="54"
          rx="14"
          fill="#2d1c42"
          stroke="#d4b4e6"
          strokeWidth="2"
        />
        <rect
          x="200"
          y="98"
          width="30"
          height="54"
          rx="14"
          fill="#2d1c42"
          stroke="#d4b4e6"
          strokeWidth="2"
        />
        <rect x="97" y="110" width="8" height="30" rx="4" fill="rgba(229,181,201,0.55)" />
        <rect x="215" y="110" width="8" height="30" rx="4" fill="rgba(229,181,201,0.55)" />
        <ellipse cx="160" cy="166" rx="56" ry="7" fill="rgba(10,5,18,0.55)" />
      </svg>
    );
  }

  if (type === "keyboard") {
    return (
      <svg
        className="ecom-product-svg"
        viewBox="0 0 320 200"
        fill="none"
        role="img"
        aria-label={`${name} illustration`}
      >
        <defs>
          <radialGradient id="ecomGlowB" cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#e5b5c9" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1b1128" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="320" height="200" fill="url(#ecomGlowB)" />
        <rect
          x="52"
          y="64"
          width="216"
          height="84"
          rx="14"
          fill="#28183b"
          stroke="#d4b4e6"
          strokeWidth="1.8"
        />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((col) => (
          <rect
            key={`r1-${col}`}
            x={66 + col * 24}
            y="78"
            width="18"
            height="15"
            rx="4"
            fill={col === 7 ? "#e5b5c9" : "rgba(212,180,230,0.22)"}
            stroke="rgba(212,180,230,0.36)"
            strokeWidth="1"
          />
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((col) => (
          <rect
            key={`r2-${col}`}
            x={72 + col * 25}
            y="99"
            width="19"
            height="15"
            rx="4"
            fill="rgba(212,180,230,0.18)"
            stroke="rgba(212,180,230,0.3)"
            strokeWidth="1"
          />
        ))}
        <rect
          x="104"
          y="120"
          width="110"
          height="15"
          rx="4"
          fill="rgba(229,181,201,0.3)"
          stroke="rgba(229,181,201,0.5)"
          strokeWidth="1"
        />
        <ellipse cx="160" cy="166" rx="82" ry="7" fill="rgba(10,5,18,0.52)" />
      </svg>
    );
  }

  if (type === "lamp") {
    return (
      <svg
        className="ecom-product-svg"
        viewBox="0 0 320 200"
        fill="none"
        role="img"
        aria-label={`${name} illustration`}
      >
        <defs>
          <radialGradient id="ecomGlowC" cx="50%" cy="38%" r="48%">
            <stop offset="0%" stopColor="#f2d6ea" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#b98ed4" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#1b1128" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="320" height="200" fill="url(#ecomGlowC)" />
        <ellipse
          cx="160"
          cy="74"
          rx="46"
          ry="24"
          stroke="#f1d5e8"
          strokeWidth="5"
        />
        <ellipse
          cx="160"
          cy="74"
          rx="36"
          ry="16"
          stroke="rgba(212,180,230,0.45)"
          strokeWidth="1.5"
        />
        <line x1="160" y1="98" x2="160" y2="152" stroke="#d4b4e6" strokeWidth="4" strokeLinecap="round" />
        <ellipse
          cx="160"
          cy="156"
          rx="44"
          ry="10"
          fill="#2d1c42"
          stroke="#d4b4e6"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  return (
    <svg
      className="ecom-product-svg"
      viewBox="0 0 320 200"
      fill="none"
      role="img"
      aria-label={`${name} illustration`}
    >
      <defs>
        <radialGradient id="ecomGlowD" cx="50%" cy="50%" r="46%">
          <stop offset="0%" stopColor="#d4b4e6" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#1b1128" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill="url(#ecomGlowD)" />
      <rect
        x="128"
        y="46"
        width="64"
        height="16"
        rx="6"
        fill="#3e2758"
        stroke="#e5b5c9"
        strokeWidth="1.6"
      />
      <path
        d="M132 62 H188 L182 152 C181 158 176 162 170 162 H150 C144 162 139 158 138 152 L132 62 Z"
        fill="#29183c"
        stroke="#d4b4e6"
        strokeWidth="1.8"
      />
      <line x1="145" y1="94" x2="175" y2="94" stroke="rgba(229,181,201,0.55)" strokeWidth="2" strokeLinecap="round" />
      <line x1="150" y1="104" x2="170" y2="104" stroke="rgba(212,180,230,0.4)" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="160" cy="170" rx="34" ry="6" fill="rgba(10,5,18,0.55)" />
    </svg>
  );
}

export default function EcommerceLab() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [inspectedProductId, setInspectedProductId] = useState(null);
  const [cartQuantities, setCartQuantities] = useState({});
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [orderSequence, setOrderSequence] = useState(101);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return SAMPLE_PRODUCTS;
    return SAMPLE_PRODUCTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const inspectedProduct = useMemo(
    () => SAMPLE_PRODUCTS.find((item) => item.id === inspectedProductId) || null,
    [inspectedProductId]
  );

  const cartItems = useMemo(() => {
    return SAMPLE_PRODUCTS.filter((item) => (cartQuantities[item.id] || 0) > 0).map(
      (item) => {
        const quantity = cartQuantities[item.id];
        return {
          ...item,
          quantity,
          lineTotal: item.price * quantity,
        };
      }
    );
  }, [cartQuantities]);

  const totalItemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  );

  const shipping = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_RATE;
  }, [subtotal]);

  const total = subtotal + shipping;
  const amountUntilFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleAddToCart = (productId) => {
    setCompletedOrder(null);
    setCartQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
    setRecentlyAddedId(productId);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === productId ? null : current));
    }, 900);
  };

  const handleUpdateQuantity = (productId, delta) => {
    setCompletedOrder(null);
    setCartQuantities((prev) => {
      const nextQty = (prev[productId] || 0) + delta;
      if (nextQty <= 0) {
        const updated = { ...prev };
        delete updated[productId];
        return updated;
      }
      return { ...prev, [productId]: nextQty };
    });
  };

  const handleRemoveItem = (productId) => {
    setCompletedOrder(null);
    setCartQuantities((prev) => {
      const updated = { ...prev };
      delete updated[productId];
      return updated;
    });
  };

  const handleSimulatedCheckout = () => {
    if (cartItems.length === 0) return;

    const orderSnapshot = {
      reference: `DEMO-2026-${orderSequence}`,
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        lineTotal: item.lineTotal,
      })),
      subtotal,
      shipping,
      total,
    };

    setCompletedOrder(orderSnapshot);
    setOrderSequence((prev) => prev + 1);
    setCartQuantities({});
  };

  const handleResetDemo = () => {
    setSelectedCategory("All");
    setInspectedProductId(null);
    setCartQuantities({});
    setRecentlyAddedId(null);
    setCompletedOrder(null);
  };

  return (
    <div className="plab-root">
      {/* Lab Header */}
      <div className="plab-header">
        <div className="plab-header-copy">
          <span className="plab-kicker">INTERACTIVE LAB · SIMULATED STOREFRONT</span>
          <h4 className="plab-title">E-Commerce Storefront &amp; Cart Demo</h4>
          <p className="plab-subtitle">
            Browse sample products, filter by category, inspect product details,
            adjust cart quantities, and run a simulated checkout flow.
          </p>
        </div>

        <button
          type="button"
          className="plab-reset-btn"
          onClick={handleResetDemo}
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Reset Demo</span>
        </button>
      </div>

      {/* Explicit Simulation Notice */}
      <div className="plab-sim-notice" role="note">
        <Info size={16} aria-hidden="true" />
        <span>
          Client-side interactive demonstration using sample catalog data. No
          real payment gateway, personal data collection, or live backend order
          processing is active.
        </span>
      </div>

      {/* Category Filter Toolbar */}
      <div className="ecom-toolbar">
        <div
          className="ecom-filters"
          role="tablist"
          aria-label="Filter sample products by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ecom-filter-btn ${isActive ? "is-active" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <span className="ecom-catalog-count">
          Showing {filteredProducts.length} of {SAMPLE_PRODUCTS.length} sample products
        </span>
      </div>

      {/* Main Split: Product Catalog + Live Cart */}
      <div className="ecom-layout">
        <div className="ecom-catalog-col">
          {/* Product Grid */}
          <div className="ecom-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredProducts.map((product) => {
                const inBagQty = cartQuantities[product.id] || 0;
                const isAdded = recentlyAddedId === product.id;
                const isSelected = inspectedProductId === product.id;

                return (
                  <motion.article
                    key={product.id}
                    layout={!shouldReduceMotion}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
                    className={`ecom-product-card ${isSelected ? "is-selected" : ""}`}
                  >
                    <button
                      type="button"
                      className="ecom-product-visual"
                      onClick={() =>
                        setInspectedProductId((curr) =>
                          curr === product.id ? null : product.id
                        )
                      }
                      aria-label={`View sample details for ${product.name}`}
                    >
                      <ProductIllustration
                        type={product.artwork}
                        name={product.name}
                      />
                    </button>

                    <div className="ecom-product-body">
                      <div className="ecom-product-meta">
                        <span className="ecom-product-cat">{product.category}</span>
                        {inBagQty > 0 && (
                          <span className="ecom-product-inbag">
                            {inBagQty} in cart
                          </span>
                        )}
                      </div>

                      <h5 className="ecom-product-name">{product.name}</h5>
                      <p className="ecom-product-desc">{product.description}</p>

                      <div className="ecom-product-footer">
                        <span className="ecom-product-price">
                          {formatCurrency(product.price)}
                        </span>

                        <div className="ecom-product-actions">
                          <button
                            type="button"
                            className="ecom-detail-btn"
                            onClick={() =>
                              setInspectedProductId((curr) =>
                                curr === product.id ? null : product.id
                              )
                            }
                            aria-expanded={isSelected}
                          >
                            {isSelected ? "Hide" : "Details"}
                          </button>

                          <button
                            type="button"
                            className={`ecom-add-btn ${isAdded ? "is-added" : ""}`}
                            onClick={() => handleAddToCart(product.id)}
                          >
                            {isAdded ? (
                              <>
                                <Check size={13} aria-hidden="true" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus size={13} aria-hidden="true" />
                                <span>Add to Cart</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Inline Product Details Inspector */}
          <AnimatePresence initial={false}>
            {inspectedProduct && (
              <motion.div
                key={inspectedProduct.id}
                className="ecom-inspector"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
              >
                <div className="ecom-inspector-top">
                  <div>
                    <span className="ecom-inspector-eyebrow">
                      Sample Product Details · {inspectedProduct.category}
                    </span>
                    <h5 className="ecom-inspector-title">
                      {inspectedProduct.name}
                    </h5>
                  </div>
                  <button
                    type="button"
                    className="ecom-inspector-close"
                    onClick={() => setInspectedProductId(null)}
                    aria-label="Close product details"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>

                <p className="ecom-inspector-desc">
                  {inspectedProduct.description}
                </p>

                <ul className="ecom-inspector-specs">
                  {inspectedProduct.specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>

                <div className="ecom-inspector-footer">
                  <span className="ecom-product-price">
                    {formatCurrency(inspectedProduct.price)}
                  </span>
                  <button
                    type="button"
                    className="ecom-add-btn"
                    onClick={() => handleAddToCart(inspectedProduct.id)}
                  >
                    <Plus size={13} aria-hidden="true" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive Cart & Simulated Checkout Column */}
        <aside className="ecom-cart-panel" aria-label="Simulated shopping cart">
          <div className="ecom-cart-head">
            <h5 className="ecom-cart-title">
              <ShoppingBag size={17} aria-hidden="true" />
              <span>Shopping Cart</span>
            </h5>
            <span className="ecom-cart-count" aria-live="polite">
              {totalItemCount} {totalItemCount === 1 ? "item" : "items"}
            </span>
          </div>

          {completedOrder ? (
            <motion.div
              key={completedOrder.reference}
              className="ecom-confirmation"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.24 }}
            >
              <div className="ecom-confirmation-banner">
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <h5>Simulated Order Confirmed</h5>
                  <p>
                    Demo checkout completed successfully. No payment or personal
                    data was collected.
                  </p>
                </div>
              </div>

              <span className="ecom-order-id">
                Reference: {completedOrder.reference} (Demo)
              </span>

              <ul className="ecom-order-list">
                {completedOrder.items.map((item) => (
                  <li key={item.id}>
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>{formatCurrency(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>

              <div className="ecom-summary">
                <div className="ecom-summary-row">
                  <span>Subtotal</span>
                  <span>{formatCurrency(completedOrder.subtotal)}</span>
                </div>
                <div className="ecom-summary-row">
                  <span>Estimated Shipping</span>
                  <span>
                    {completedOrder.shipping === 0
                      ? "Free"
                      : formatCurrency(completedOrder.shipping)}
                  </span>
                </div>
                <div className="ecom-summary-row is-total">
                  <span>Simulated Total</span>
                  <span>{formatCurrency(completedOrder.total)}</span>
                </div>
              </div>

              <button
                type="button"
                className="ecom-continue-btn"
                onClick={() => setCompletedOrder(null)}
              >
                Continue Demo Shopping
              </button>
            </motion.div>
          ) : cartItems.length === 0 ? (
            <div className="ecom-empty-cart">
              <span className="ecom-empty-icon" aria-hidden="true">
                <ShoppingBag size={20} strokeWidth={1.6} />
              </span>
              <p>
                Your demo cart is empty. Add sample products to test live
                quantity updates and simulated checkout.
              </p>
            </div>
          ) : (
            <>
              <ul className="ecom-cart-items">
                {cartItems.map((item) => (
                  <li key={item.id} className="ecom-cart-item">
                    <div className="ecom-cart-item-top">
                      <div>
                        <p className="ecom-cart-item-name">{item.name}</p>
                        <span className="ecom-cart-item-unit">
                          {formatCurrency(item.price)} each
                        </span>
                      </div>
                      <button
                        type="button"
                        className="ecom-remove-btn"
                        onClick={() => handleRemoveItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        title="Remove item"
                      >
                        <Trash2 size={14} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="ecom-cart-item-bottom">
                      <div className="ecom-qty-group">
                        <button
                          type="button"
                          className="ecom-qty-btn"
                          onClick={() => handleUpdateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus size={13} aria-hidden="true" />
                        </button>
                        <span className="ecom-qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          className="ecom-qty-btn"
                          onClick={() => handleUpdateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus size={13} aria-hidden="true" />
                        </button>
                      </div>

                      <span className="ecom-line-total">
                        {formatCurrency(item.lineTotal)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="ecom-summary">
                <div className="ecom-summary-row">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="ecom-summary-row">
                  <span>Estimated Shipping</span>
                  <span>
                    {shipping === 0 ? "Free" : formatCurrency(shipping)}
                  </span>
                </div>
                {amountUntilFreeShipping > 0 && (
                  <p className="ecom-shipping-hint">
                    Add {formatCurrency(amountUntilFreeShipping)} more for free
                    simulated shipping
                  </p>
                )}
                <div className="ecom-summary-row is-total">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              <button
                type="button"
                className="ecom-checkout-btn"
                onClick={handleSimulatedCheckout}
              >
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>Place Simulated Order</span>
              </button>
              <p className="ecom-checkout-note">
                Demonstration only — no real payment or personal info collected
              </p>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
