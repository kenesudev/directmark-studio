"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Award,
  Clock,
  MapPin,
  Plus,
  Search,
  ShoppingBag,
} from "lucide-react";
import { DemoBanner } from "@/components/ui/DemoBanner";
import { DemoLang, LangToggle } from "@/components/ui/LangToggle";
import { Toast } from "@/components/ui/Toast";
import { CustomizerSheet } from "@/components/cafe/CustomizerSheet";
import { CheckoutSheet } from "@/components/cafe/CheckoutSheet";
import { LoyaltyCardModal } from "@/components/cafe/LoyaltyCardModal";
import { CAFE_CATEGORIES, INITIAL_CAFE_ITEMS } from "@/lib/mockData";
import { loadCafeItemsSync, loadLoyaltyProfiles } from "@/lib/storage";
import { CafeCategory, CafeItem, CartItem } from "@/lib/types";
import { formatPHP } from "@/lib/utils";

export function CafeDemoApp() {
  const [items, setItems] = useState<CafeItem[]>(INITIAL_CAFE_ITEMS);
  const [category, setCategory] = useState<CafeCategory>("All Items");
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState<CafeItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [lang, setLang] = useState<DemoLang>("en");
  const [loyaltyOpen, setLoyaltyOpen] = useState(false);
  const [loyaltyStamps, setLoyaltyStamps] = useState(6);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      setItems(loadCafeItemsSync());
      const profiles = loadLoyaltyProfiles();
      const maria = profiles.find((p) => p.phone === "09175550192");
      if (maria) setLoyaltyStamps(maria.stamps);
    });
    const onStorage = () => {
      setItems(loadCafeItemsSync());
      const profiles = loadLoyaltyProfiles();
      const maria = profiles.find((p) => p.phone === "09175550192");
      if (maria) setLoyaltyStamps(maria.stamps);
    };
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCat = category === "All Items" || item.category === category;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [items, category, search]);

  const cartCount = cart.reduce((sum, ci) => sum + ci.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, ci) => sum + ci.unitPrice * ci.quantity,
    0
  );

  const handleAddToCart = (ci: CartItem) => {
    setCart((prev) => [...prev, ci]);
    setToast(`Added ${ci.quantity}x ${ci.item.name} to your order.`);
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((ci) =>
          ci.cartId === cartId
            ? { ...ci, quantity: Math.max(0, ci.quantity + delta) }
            : ci
        )
        .filter((ci) => ci.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCart((prev) => prev.filter((ci) => ci.cartId !== cartId));
  };

  return (
    <div className="min-h-screen bg-white pb-28">
      <DemoBanner
        demoName="Kape Lipa Roastery"
        customerHref="/demo/cafe"
        adminHref="/demo/cafe/admin"
      />
      <Toast message={toast} onClose={() => setToast(null)} />

      {/* Editorial Cafe Header */}
      <header className="border-b border-[#E5E5E3] bg-[#F9F9F8]">
        <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6 sm:py-9">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#15803D]/25 bg-white px-3 py-1 text-xs font-semibold text-[#15803D]">
                  <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                  <span>
                    {lang === "tl"
                      ? "Bukas Ngayon • 7:00 AM – 10:00 PM"
                      : "Open Today • 7:00 AM – 10:00 PM"}
                  </span>
                </div>
                <LangToggle value={lang} onChange={setLang} />
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0D0E0D] sm:text-4xl">
                Kape Lipa Roastery
              </h1>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#525252] sm:text-sm">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#0D0E0D]" />
                  JP Laurel Hwy, Lipa City, Batangas
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  10–15 min pickup ready
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLoyaltyOpen(true)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 self-start rounded-lg border border-[#15803D]/30 bg-white px-4 py-2 text-xs font-semibold text-[#15803D] transition-colors hover:bg-[#15803D]/5 sm:self-auto"
            >
              <Award className="h-4 w-4" />
              <span>Loyalty Stamp Card ({loyaltyStamps}/8)</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative mt-6 max-w-lg">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === "tl"
                  ? "Maghanap ng kape, matcha, o tinapay..."
                  : "Search Barako, Spanish latte, matcha, cheesecake..."
              }
              className="h-12 w-full rounded-lg border border-[#E5E5E3] bg-white pl-10 pr-4 text-sm text-[#0D0E0D] placeholder:text-[#9CA3AF] focus:border-[#0D0E0D] focus:outline-none"
            />
          </div>
        </div>
      </header>

      {/* Category Pill Navigation */}
      <div className="sticky top-[44px] z-20 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="no-scrollbar mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
          {CAFE_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                    : "border-[#E5E5E3] bg-[#F9F9F8] text-[#525252] hover:border-[#0D0E0D] hover:text-[#0D0E0D]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
            {category}{" "}
            <span className="text-sm font-normal text-[#525252]">
              ({filteredItems.length})
            </span>
          </h2>
          <p className="text-[11px] font-medium text-[#525252]">
            {lang === "tl"
              ? "Direktang presyo · Walang app markup"
              : "Direct pricing · Commission-free"}
          </p>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-10 text-center">
            <p className="text-sm font-semibold text-[#0D0E0D]">
              No menu items match “{search}”
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All Items");
              }}
              className="mt-3 text-xs font-semibold text-[#0D0E0D] hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                onClick={() => item.available && setSelectedItem(item)}
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#E5E5E3] bg-white transition-all ${
                  item.available
                    ? "cursor-pointer hover:border-[#0D0E0D]"
                    : "cursor-not-allowed opacity-70"
                }`}
              >
                <div className="relative aspect-square w-full overflow-hidden border-b border-[#E5E5E3] bg-[#F9F9F8]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`h-full w-full object-cover transition-transform duration-500 ${
                      item.available
                        ? "group-hover:scale-[1.04]"
                        : "grayscale"
                    }`}
                  />
                  <span
                    className={`absolute left-2.5 top-2.5 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      item.available
                        ? "border-[#15803D]/25 bg-white text-[#15803D]"
                        : "border-[#E5E5E3] bg-white text-[#6B7280]"
                    }`}
                  >
                    {item.available ? "Available" : "Sold Out"}
                  </span>
                  {item.tag && item.available && (
                    <span className="hidden rounded-full border border-[#E5E5E3] bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-[#0D0E0D] sm:inline-flex sm:absolute sm:right-2.5 sm:top-2.5">
                      {item.tag}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <h3 className="font-display text-sm font-bold leading-snug text-[#0D0E0D] sm:text-base">
                    {item.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 flex-1 text-[11px] leading-relaxed text-[#525252] sm:text-xs">
                    {item.description}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#E5E5E3] pt-2.5">
                    <span className="font-display text-sm font-extrabold text-[#0D0E0D] sm:text-base">
                      {formatPHP(item.price)}
                    </span>
                    <button
                      type="button"
                      disabled={!item.available}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (item.available) setSelectedItem(item);
                      }}
                      className={`inline-flex h-9 items-center justify-center gap-1 rounded-lg px-2.5 text-[11px] font-semibold transition-colors sm:px-3 ${
                        item.available
                          ? "bg-[#0D0E0D] text-white hover:bg-[#1F201F]"
                          : "bg-[#F3F4F6] text-[#9CA3AF]"
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{item.available ? "Add" : "Out"}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Sticky Bottom Cart Bar (hidden on desktop when tray is empty) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E5E3] bg-white/95 px-4 py-3 backdrop-blur-sm ${
          cartCount === 0 ? "lg:hidden" : ""
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
              {cartCount === 0
                ? "Direct Order Tray"
                : `${cartCount} item${cartCount === 1 ? "" : "s"} in tray`}
            </p>
            <p className="font-display text-lg font-extrabold leading-tight text-[#0D0E0D]">
              {formatPHP(cartSubtotal)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            className={`inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors ${
              cartCount > 0
                ? "bg-[#0D0E0D] text-white hover:bg-[#1F201F]"
                : "border border-[#E5E5E3] bg-[#F9F9F8] text-[#0D0E0D] hover:bg-white"
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>View Order</span>
          </button>
        </div>
      </div>

      <CustomizerSheet
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={handleAddToCart}
      />
      <CheckoutSheet
        isOpen={checkoutOpen}
        cart={cart}
        lang={lang}
        onClose={() => setCheckoutOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onNotify={(msg) => setToast(msg)}
      />
      <LoyaltyCardModal
        isOpen={loyaltyOpen}
        onClose={() => setLoyaltyOpen(false)}
        onNotify={(msg) => setToast(msg)}
        onStampsChanged={(stamps) => setLoyaltyStamps(stamps)}
      />
    </div>
  );
}
