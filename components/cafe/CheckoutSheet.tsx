"use client";

import React, { useState } from "react";
import {
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { CartItem } from "@/lib/types";
import {
  buildMessengerUrl,
  buildViberUrl,
  copyToClipboard,
  formatPHP,
} from "@/lib/utils";

interface CheckoutSheetProps {
  isOpen: boolean;
  cart: CartItem[];
  lang?: "en" | "tl";
  onClose: () => void;
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
  onNotify: (msg: string) => void;
}

export function CheckoutSheet({
  isOpen,
  cart,
  lang = "en",
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNotify,
}: CheckoutSheetProps) {
  const [orderType, setOrderType] = useState<"Store Pickup" | "Local Delivery">(
    "Local Delivery"
  );
  const [customerName, setCustomerName] = useState("");
  const [contact, setContact] = useState("");
  const [addressOrTime, setAddressOrTime] = useState("");

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, ci) => sum + ci.unitPrice * ci.quantity, 0);
  const deliveryFee = orderType === "Local Delivery" && cart.length > 0 ? 45 : 0;
  const grandTotal = subtotal + deliveryFee;

  const itemLines = cart
    .map((ci) => {
      const header = `${ci.quantity}x ${ci.item.name}${
        ci.size ? ` (${ci.size})` : ""
      } — ${formatPHP(ci.unitPrice * ci.quantity, 2)}`;
      const mods: string[] = [];
      if (ci.milk && ci.milk !== "Dairy Standard") mods.push(`   - ${ci.milk} (+₱35)`);
      if (ci.sweetness) mods.push(`   - ${ci.sweetness} Sweetness`);
      ci.addOns.forEach((a) => mods.push(`   - + ${a}`));
      if (ci.note) mods.push(`   - Note: ${ci.note}`);
      return [header, ...mods].join("\n");
    })
    .join("\n");

  const orderSlip = `${
    lang === "tl" ? "Hi Kape Lipa! Narito po ang aming direct order:\n\n" : ""
  }==================================
*KAPE LIPA ROASTERY — ORDER SUMMARY*
==================================
Order Type: ${orderType}
Customer: ${customerName || "[Your Name]"} (${contact || "09XX-XXX-XXXX"})
${orderType === "Local Delivery" ? "Address" : "Pickup Time"}: ${
    addressOrTime ||
    (orderType === "Local Delivery"
      ? "Brgy. Marawoy, Lipa City"
      : "Today, 2:30 PM")
  }
----------------------------------
${itemLines || "(No items yet)"}
----------------------------------
Subtotal: ${formatPHP(subtotal, 2)}${
    deliveryFee > 0 ? `\nLipa Delivery Fee: ${formatPHP(deliveryFee, 2)}` : ""
  }
Total Amount: ${formatPHP(grandTotal, 2)}
Payment: Direct settlement with the cafe upon confirmation
==================================`;

  const handleSendMessenger = async () => {
    await copyToClipboard(orderSlip);
    onNotify("Order summary copied! Opening Messenger.");
    window.open(
      buildMessengerUrl("directmarkstudio", orderSlip),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopySlip = async () => {
    const ok = await copyToClipboard(orderSlip);
    if (ok) onNotify("Order summary copied to clipboard.");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0D0E0D]/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-[#E5E5E3] bg-white sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E5E3] px-5 py-4">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
              Direct Order Summary
            </p>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              Your Tray ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E3] bg-[#F9F9F8] text-[#525252] hover:text-[#0D0E0D]"
            aria-label="Close checkout"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-6 text-center">
              <p className="text-sm font-semibold text-[#0D0E0D]">
                Your order tray is empty
              </p>
              <p className="mt-1 text-xs text-[#525252]">
                Tap any coffee or pastry item to customize and add it here.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-2.5">
                {cart.map((ci) => (
                  <div
                    key={ci.cartId}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0D0E0D]">
                        {ci.item.name}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#525252]">
                        {[
                          ci.size,
                          ci.milk,
                          ci.sweetness ? `${ci.sweetness} sweet` : null,
                          ...ci.addOns,
                        ]
                          .filter(Boolean)
                          .join(" · ") || "Standard preparation"}
                      </p>
                      {ci.note && (
                        <p className="mt-0.5 text-[11px] italic text-[#525252]">
                          “{ci.note}”
                        </p>
                      )}
                      <p className="mt-1 font-mono text-xs font-semibold text-[#0D0E0D]">
                        {formatPHP(ci.unitPrice * ci.quantity)}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center rounded-lg border border-[#E5E5E3] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(ci.cartId, -1)}
                          className="flex h-8 w-8 items-center justify-center text-[#0D0E0D]"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center font-mono text-xs font-semibold">
                          {ci.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(ci.cartId, 1)}
                          className="flex h-8 w-8 items-center justify-center text-[#0D0E0D]"
                          aria-label="Increase"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(ci.cartId)}
                        className="flex h-8 w-8 items-center justify-center rounded-md text-[#525252] hover:bg-white hover:text-[#0D0E0D]"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-medium text-[#525252] hover:text-[#0D0E0D]"
                >
                  Clear all items
                </button>
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0D0E0D]">
                  Fulfillment
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(["Store Pickup", "Local Delivery"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setOrderType(type)}
                      className={`h-11 rounded-full border text-xs font-semibold transition-colors ${
                        orderType === type
                          ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                          : "border-[#E5E5E3] bg-[#F9F9F8] text-[#0D0E0D]"
                      }`}
                    >
                      {type === "Local Delivery"
                        ? "Local Delivery (+₱45)"
                        : "Store Pickup (Free)"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cafe-name"
                    className="mb-1 block text-xs font-semibold text-[#0D0E0D]"
                  >
                    Full Name
                  </label>
                  <input
                    id="cafe-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Maria Santos"
                    className="h-11 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-xs focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cafe-contact"
                    className="mb-1 block text-xs font-semibold text-[#0D0E0D]"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="cafe-contact"
                    type="tel"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="0917-XXX-XXXX"
                    className="h-11 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-xs focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cafe-addr"
                  className="mb-1 block text-xs font-semibold text-[#0D0E0D]"
                >
                  {orderType === "Local Delivery"
                    ? "Delivery Address (Lipa City)"
                    : "Preferred Pickup Time"}
                </label>
                <input
                  id="cafe-addr"
                  type="text"
                  value={addressOrTime}
                  onChange={(e) => setAddressOrTime(e.target.value)}
                  placeholder={
                    orderType === "Local Delivery"
                      ? "Brgy. Marawoy, Lipa City"
                      : "Today, 2:30 PM"
                  }
                  className="h-11 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-xs focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-2 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#525252]">Subtotal</span>
                  <span className="font-mono font-semibold text-[#0D0E0D]">
                    {formatPHP(subtotal, 2)}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#525252]">Lipa Rider Fee</span>
                    <span className="font-mono font-semibold text-[#0D0E0D]">
                      {formatPHP(deliveryFee, 2)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between border-t border-[#E5E5E3] pt-2.5 text-base font-bold text-[#0D0E0D]">
                  <span>Total Estimate</span>
                  <span className="font-mono text-[#15803D]">
                    {formatPHP(grandTotal, 2)}
                  </span>
                </div>
                <p className="pt-1 text-[11px] leading-relaxed text-[#525252]">
                  Concept showcase: payment is settled directly with the cafe upon Messenger or Viber confirmation.
                </p>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                    Auto-Generated Order Summary
                  </p>
                  <button
                    type="button"
                    onClick={handleCopySlip}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#15803D] hover:underline"
                  >
                    <Copy className="h-3 w-3" />
                    Copy
                  </button>
                </div>
                <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3 font-mono text-[10px] leading-relaxed text-[#0D0E0D]">
                  {orderSlip}
                </pre>
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="grid grid-cols-1 gap-2 border-t border-[#E5E5E3] bg-white px-5 py-3.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleSendMessenger}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send via Messenger</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </button>
            <a
              href={buildViberUrl(orderSlip)}
              className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-4 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
            >
              <Phone className="h-4 w-4" />
              <span>Send via Viber</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
