"use client";

import React, { useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { CafeItem, CartItem } from "@/lib/types";
import { formatPHP } from "@/lib/utils";

interface CustomizerSheetProps {
  item: CafeItem | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

const ADD_ON_OPTIONS = [
  { label: "Extra Espresso Shot", price: 30 },
  { label: "Coffee Jelly", price: 20 },
];

export function CustomizerSheet({
  item,
  onClose,
  onAddToCart,
}: CustomizerSheetProps) {
  if (!item) return null;
  return (
    <CustomizerSheetInner
      key={item.id}
      item={item}
      onClose={onClose}
      onAddToCart={onAddToCart}
    />
  );
}

function CustomizerSheetInner({
  item,
  onClose,
  onAddToCart,
}: {
  item: CafeItem;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}) {
  const [size, setSize] = useState<"Regular" | "Upsize">("Regular");
  const [milk, setMilk] = useState<"Dairy Standard" | "Oat Milk" | "Almond Milk">(
    item.oatIncluded ? "Oat Milk" : "Dairy Standard"
  );
  const [sweetness, setSweetness] = useState<"0%" | "50%" | "100%">("50%");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [quantity, setQuantity] = useState(1);

  const isDrink = item.isDrink;
  const sizeExtra = isDrink && size === "Upsize" ? 30 : 0;
  const milkExtra =
    isDrink &&
    ((milk === "Oat Milk" && !item.oatIncluded) || milk === "Almond Milk")
      ? 35
      : 0;
  const addOnsExtra = isDrink
    ? selectedAddOns.reduce((sum, label) => {
        const found = ADD_ON_OPTIONS.find((a) => a.label === label);
        return sum + (found ? found.price : 0);
      }, 0)
    : 0;

  const unitPrice = item.price + sizeExtra + milkExtra + addOnsExtra;
  const total = unitPrice * quantity;

  const toggleAddOn = (label: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const handleAdd = () => {
    const cartItem: CartItem = {
      cartId: `${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      item,
      quantity,
      size: isDrink ? size : undefined,
      milk: isDrink ? milk : undefined,
      sweetness: isDrink ? sweetness : undefined,
      addOns: isDrink ? selectedAddOns : [],
      note: note.trim() || undefined,
      unitPrice,
    };
    onAddToCart(cartItem);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0D0E0D]/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border border-[#E5E5E3] bg-white sm:rounded-2xl">
        {/* Header Image */}
        <div className="relative aspect-[16/9] w-full shrink-0 border-b border-[#E5E5E3] bg-[#F9F9F8]">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E3] bg-white/95 text-[#0D0E0D] shadow-sm hover:bg-white"
            aria-label="Close customizer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0D0E0D]">
                {item.category}
              </p>
              <h2 className="mt-0.5 font-display text-xl font-bold text-[#0D0E0D]">
                {item.name}
              </h2>
            </div>
            <span className="font-display text-lg font-bold text-[#0D0E0D]">
              {formatPHP(item.price)}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">
            {item.description}
          </p>

          {isDrink ? (
            <div className="mt-5 space-y-5">
              {/* Size */}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0D0E0D]">
                  Serving Size
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "Regular" as const, sub: "Base (12oz)" },
                    { id: "Upsize" as const, sub: "+₱30 (16oz)" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSize(opt.id)}
                      className={`flex min-h-[48px] flex-col items-start justify-center rounded-lg border px-3.5 py-2 text-left transition-colors ${
                        size === opt.id
                          ? "border-[#0D0E0D] bg-[#0D0E0D]/5 text-[#0D0E0D]"
                          : "border-[#E5E5E3] bg-[#F9F9F8] text-[#525252] hover:bg-white"
                      }`}
                    >
                      <span className="text-xs font-semibold text-[#0D0E0D]">
                        {opt.id}
                      </span>
                      <span className="text-[11px]">{opt.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Milk */}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0D0E0D]">
                  Milk Preference
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    {
                      id: "Dairy Standard" as const,
                      label: "Dairy",
                      extra: item.oatIncluded ? "Swap (₱0)" : "Base",
                    },
                    {
                      id: "Oat Milk" as const,
                      label: "Oat Milk",
                      extra: item.oatIncluded ? "Included (₱0)" : "+₱35",
                    },
                    {
                      id: "Almond Milk" as const,
                      label: "Almond",
                      extra: "+₱35",
                    },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMilk(opt.id)}
                      className={`flex min-h-[48px] flex-col items-center justify-center rounded-lg border px-2 py-2 text-center transition-colors ${
                        milk === opt.id
                          ? "border-[#0D0E0D] bg-[#0D0E0D]/5"
                          : "border-[#E5E5E3] bg-[#F9F9F8] hover:bg-white"
                      }`}
                    >
                      <span className="text-xs font-semibold text-[#0D0E0D]">
                        {opt.label}
                      </span>
                      <span className="text-[10px] text-[#525252]">
                        {opt.extra}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sweetness */}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0D0E0D]">
                  Sweetness Level
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(["0%", "50%", "100%"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSweetness(lvl)}
                      className={`flex h-11 items-center justify-center rounded-lg border text-xs font-semibold transition-colors ${
                        sweetness === lvl
                          ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                          : "border-[#E5E5E3] bg-[#F9F9F8] text-[#0D0E0D] hover:bg-white"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-ons */}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0D0E0D]">
                  Optional Add-ons
                </p>
                <div className="space-y-2">
                  {ADD_ON_OPTIONS.map((addon) => {
                    const checked = selectedAddOns.includes(addon.label);
                    return (
                      <button
                        key={addon.label}
                        type="button"
                        onClick={() => toggleAddOn(addon.label)}
                        className={`flex min-h-[46px] w-full items-center justify-between rounded-lg border px-3.5 py-2 text-xs transition-colors ${
                          checked
                            ? "border-[#15803D] bg-[#15803D]/5"
                            : "border-[#E5E5E3] bg-[#F9F9F8] hover:bg-white"
                        }`}
                      >
                        <span className="font-semibold text-[#0D0E0D]">
                          {addon.label}
                        </span>
                        <span
                          className={`font-semibold ${
                            checked ? "text-[#15803D]" : "text-[#525252]"
                          }`}
                        >
                          +{formatPHP(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}

          {/* Note */}
          <div className="mt-5">
            <label
              htmlFor="item-note"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0D0E0D]"
            >
              Special Note / Gift Message (Optional)
            </label>
            <input
              id="item-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={isDrink ? "e.g., Less ice, extra straw" : "e.g., Slice into 2, add candle"}
              className="h-11 w-full rounded-lg border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-xs text-[#0D0E0D] placeholder:text-[#9CA3AF] focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Bottom Sticky Bar */}
        <div className="flex items-center gap-3 border-t border-[#E5E5E3] bg-white px-5 py-3.5">
          <div className="flex items-center rounded-lg border border-[#E5E5E3] bg-[#F9F9F8]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-11 w-10 items-center justify-center text-[#0D0E0D] hover:bg-white"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-7 text-center text-sm font-bold text-[#0D0E0D]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex h-11 w-10 items-center justify-center text-[#0D0E0D] hover:bg-white"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex h-11 flex-1 items-center justify-between rounded-full bg-[#0D0E0D] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1F201F]"
          >
            <span>Add to Order</span>
            <span>{formatPHP(total)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
