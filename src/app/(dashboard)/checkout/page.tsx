"use client";

import { useState, useEffect, useCallback } from "react";
import React from "react";
const Suspense = React.Suspense;
import { useSearchParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2, Tag, X, Loader2, Sparkles,
  ShieldCheck, CreditCard, AlertCircle, ArrowLeft,
  Zap, Clock, BadgePercent,
} from "lucide-react";
import toast from "react-hot-toast";

// ── Plan data ────────────────────────────────────────────────────────────────
const PLANS = {
  pro: {
    name: "Pro",
    price: 50,
    credits: 100,
    color: "text-teal-400",
    border: "border-teal-500/25",
    highlight: "bg-teal-500/08",
    features: [
      "100 credits per month",
      "All 6 AI tools",
      "Unlimited content library",
      "Priority AI generation",
      "Priority email support",
    ],
  },
  enterprise: {
    name: "Enterprise",
    price: 250,
    credits: 500,
    color: "text-amber-400",
    border: "border-amber-500/25",
    highlight: "bg-amber-500/08",
    features: [
      "500 credits per month",
      "All 6 AI tools + API access",
      "Unlimited content library",
      "Advanced analytics",
      "Dedicated support",
    ],
  },
};
type PlanKey = keyof typeof PLANS;

interface AppliedCoupon {
  id: string;
  code: string;
  discountType: "percent" | "flat_credits";
  discountValue: number;
  description: string | null;
}

// ── Coupon status type ────────────────────────────────────────────────────────
type CouponStatus = "idle" | "validating" | "valid" | "invalid";

// ── Main checkout content ─────────────────────────────────────────────────────
function CheckoutContent() {
  const searchParams              = useSearchParams();
  const router                    = useRouter();
  const { data: session, update } = useSession();

  const planKey = (searchParams.get("plan") ?? "pro") as PlanKey;
  const plan    = PLANS[planKey] ?? PLANS.pro;

  // Coupon state
  const [couponInput,   setCouponInput]   = useState(searchParams.get("coupon") ?? "");
  const [couponStatus,  setCouponStatus]  = useState<CouponStatus>("idle");
  const [appliedCoupon, setAppliedCoupon] = useState<AppliedCoupon | null>(null);
  const [couponError,   setCouponError]   = useState("");
  const [placing,       setPlacing]       = useState(false);

  // Pricing calculations
  const discountAmount = appliedCoupon?.discountType === "percent"
    ? Math.round((plan.price * appliedCoupon.discountValue) / 100) : 0;
  const bonusCredits = appliedCoupon?.discountType === "flat_credits"
    ? appliedCoupon.discountValue : 0;
  const finalPrice   = Math.max(0, plan.price - discountAmount);
  const totalCredits = plan.credits + bonusCredits;
  const savings      = plan.price - finalPrice;

  // Validate coupon against database
  const validateCoupon = useCallback(async (code: string) => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) return;

    setCouponStatus("validating");
    setCouponError("");

    try {
      const res  = await fetch("/api/coupon/validate", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ code: trimmed, plan: planKey }),
      });
      const data = await res.json();

      if (!res.ok) {
        setCouponStatus("invalid");
        setCouponError(data.error ?? "Invalid coupon code");
        setAppliedCoupon(null);
      } else {
        setCouponStatus("valid");
        setAppliedCoupon(data.coupon);
        toast.success("Coupon applied successfully!");
      }
    } catch {
      setCouponStatus("invalid");
      setCouponError("Could not validate coupon. Please try again.");
    }
  }, [planKey]);

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponStatus("idle");
    setCouponError("");
  };

  // Auto-validate if coupon passed in URL
  useEffect(() => {
    const urlCoupon = searchParams.get("coupon");
    if (urlCoupon) validateCoupon(urlCoupon);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Purchase handler
  const handlePurchase = async () => {
    if (!session?.user) { router.push("/login"); return; }
    setPlacing(true);
    try {
      const res = await fetch("/api/checkout/purchase", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          plan:        planKey,
          couponId:    appliedCoupon?.id ?? null,
          finalPrice,
          totalCredits,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Payment failed. Please try again.");
        return;
      }
      await update({ credits: data.credits, plan: data.plan });
      toast.success(`🎉 You're on ${plan.name}! ${totalCredits} credits added.`);
      router.push("/dashboard");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  // ── Coupon input border color based on status
  const couponBorderClass =
    couponStatus === "valid"   ? "border-teal-500/60 focus:border-teal-500" :
    couponStatus === "invalid" ? "border-red-500/60 focus:border-red-500"   :
    "border-white/10 focus:border-teal-500/50";

  return (
    <div className="max-w-5xl mx-auto pb-16">

      {/* Back button + header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-xl glass border border-white/10 hover:border-white/20 text-gray-400 hover:text-white transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-2xl font-black text-white">Checkout</h1>
          <p className="text-sm text-gray-500">Review your order and complete payment</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">

        {/* ── LEFT: Order summary ──────────────────────────────────────── */}
        <div className="lg:col-span-3 space-y-4">

          {/* Plan card */}
          <div className="glass border border-white/08 rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-white/08">
              <h2 className="font-display font-bold text-white text-base">Order Summary</h2>
            </div>

            {/* Plan details */}
            <div className={`flex items-start gap-4 p-5 border-b border-white/06 ${plan.highlight}`}>
              <div className="w-11 h-11 rounded-xl btn-gradient flex items-center justify-center flex-shrink-0 shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-display font-black text-xl ${plan.color}`}>{plan.name} Plan</span>
                  <div className="text-right">
                    {savings > 0 && (
                      <span className="text-xs text-gray-500 line-through block">₹{plan.price}</span>
                    )}
                    <span className="text-white font-black text-xl">₹{finalPrice}</span>
                    <span className="text-gray-500 text-xs">/mo</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-sm text-amber-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="font-semibold">{totalCredits} credits</span>
                  <span className="text-gray-600">/ month</span>
                  {bonusCredits > 0 && (
                    <span className="text-teal-400 text-xs font-bold">(+{bonusCredits} bonus!)</span>
                  )}
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="p-5 border-b border-white/06">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">What's included</p>
              <ul className="space-y-2">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Price breakdown */}
            <div className="p-5 space-y-2.5">
              <div className="flex justify-between text-sm text-gray-500">
                <span>{plan.name} Plan (monthly)</span>
                <span className="text-white">₹{plan.price}</span>
              </div>

              <AnimatePresence>
                {appliedCoupon && discountAmount > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex justify-between text-sm"
                  >
                    <span className="text-teal-400 flex items-center gap-1.5">
                      <BadgePercent className="w-3.5 h-3.5" />
                      {appliedCoupon.code} ({appliedCoupon.discountValue}% off)
                    </span>
                    <span className="text-teal-400 font-semibold">−₹{discountAmount}</span>
                  </motion.div>
                )}

                {appliedCoupon && bonusCredits > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex justify-between text-sm"
                  >
                    <span className="text-amber-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {appliedCoupon.code} (+{bonusCredits} bonus credits)
                    </span>
                    <span className="text-amber-400 font-semibold">FREE</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-baseline justify-between pt-3 border-t border-white/08">
                <span className="font-bold text-white">Total due today</span>
                <div className="text-right">
                  <span className="text-2xl font-black text-white">₹{finalPrice}</span>
                  <span className="text-gray-500 text-sm">/mo</span>
                </div>
              </div>

              {savings > 0 && (
                <div className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-teal-500/08 border border-teal-500/15">
                  <BadgePercent className="w-3.5 h-3.5 text-teal-400" />
                  <span className="text-xs font-bold text-teal-300">
                    You save ₹{savings} with coupon {appliedCoupon?.code}!
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: ShieldCheck, label: "Secure payment",  sub: "256-bit SSL" },
              { icon: CreditCard,  label: "UPI / Card",      sub: "All methods" },
              { icon: Clock,       label: "Cancel anytime",  sub: "No lock-in" },
            ].map(b => (
              <div key={b.label} className="glass border border-white/07 rounded-xl p-3 text-center">
                <b.icon className="w-5 h-5 text-teal-400 mx-auto mb-1.5" />
                <p className="text-xs font-semibold text-white">{b.label}</p>
                <p className="text-[10px] text-gray-600 mt-0.5">{b.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Coupon + Payment ──────────────────────────────────── */}
        <div className="lg:col-span-2 space-y-4">

          {/* ── Coupon section ── */}
          <div className="glass border border-white/08 rounded-2xl p-5">
            <h2 className="font-display font-bold text-white mb-4 flex items-center gap-2 text-base">
              <Tag className="w-4 h-4 text-teal-400" />
              Coupon Code
            </h2>

            <AnimatePresence mode="wait">
              {couponStatus === "valid" && appliedCoupon ? (
                /* Applied state */
                <motion.div
                  key="applied"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  className="rounded-xl border border-teal-500/30 bg-teal-500/08 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-teal-400" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-teal-300 font-mono tracking-widest">
                          {appliedCoupon.code}
                        </p>
                        <p className="text-xs text-teal-500 mt-0.5">
                          {appliedCoupon.discountType === "percent"
                            ? `${appliedCoupon.discountValue}% discount — saves ₹${discountAmount}`
                            : `+${appliedCoupon.discountValue} bonus credits added`}
                        </p>
                        {appliedCoupon.description && (
                          <p className="text-xs text-gray-500 mt-0.5 italic">{appliedCoupon.description}</p>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="p-1 rounded-lg text-teal-500/60 hover:text-red-400 hover:bg-red-500/10 transition-all flex-shrink-0"
                      title="Remove coupon"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Input state */
                <motion.div key="input" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          setCouponInput(e.target.value.toUpperCase());
                          if (couponStatus !== "idle") { setCouponStatus("idle"); setCouponError(""); }
                        }}
                        onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                          if (e.key === "Enter" && couponInput.trim()) validateCoupon(couponInput);
                        }}
                        placeholder="Enter code e.g. LAUNCH50"
                        className={`w-full px-4 py-3 rounded-xl bg-white/05 border text-white text-sm font-mono placeholder-gray-600 focus:outline-none transition-all ${couponBorderClass}`}
                        disabled={couponStatus === "validating"}
                      />
                      {/* Status icon inside input */}
                      {couponStatus === "validating" && (
                        <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 animate-spin" />
                      )}
                    </div>
                    <button
                      onClick={() => validateCoupon(couponInput)}
                      disabled={!couponInput.trim() || couponStatus === "validating"}
                      className="px-4 py-3 btn-gradient rounded-xl text-white text-sm font-bold disabled:opacity-40 flex-shrink-0 transition-all"
                    >
                      {couponStatus === "validating" ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        "Apply"
                      )}
                    </button>
                  </div>

                  {/* Error message */}
                  <AnimatePresence>
                    {couponStatus === "invalid" && couponError && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="flex items-center gap-2 mt-2 px-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                        <p className="text-xs text-red-400">{couponError}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <p className="text-[11px] text-gray-600 mt-2 px-1">
                    Have a discount code? Enter it above to get a discount or bonus credits.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Payment section ── */}
          <div className="glass border border-white/08 rounded-2xl p-5 space-y-4">
            <h2 className="font-display font-bold text-white flex items-center gap-2 text-base">
              <CreditCard className="w-4 h-4 text-teal-400" />
              Payment
            </h2>

            {/* Amount box */}
            <div className="p-4 rounded-xl bg-white/03 border border-white/08 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Amount due today</span>
                <div className="text-right">
                  {savings > 0 && (
                    <span className="text-xs text-gray-600 line-through mr-1">₹{plan.price}</span>
                  )}
                  <span className="text-2xl font-black text-white">₹{finalPrice}</span>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Then ₹{finalPrice}/month · cancel anytime
              </p>
              {bonusCredits > 0 && (
                <p className="text-xs text-amber-400 font-semibold">
                  🎁 You get {totalCredits} credits this month (normally {plan.credits})
                </p>
              )}
              {savings > 0 && (
                <p className="text-xs text-teal-400 font-semibold">
                  💰 You save ₹{savings} with your coupon
                </p>
              )}
            </div>

            {/* Pay button */}
            <button
              onClick={handlePurchase}
              disabled={placing}
              className="w-full btn-gradient py-4 rounded-2xl text-white font-bold text-sm flex items-center justify-center gap-2.5 disabled:opacity-60 shadow-xl shadow-teal-500/15 transition-all"
            >
              {placing ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  Pay ₹{finalPrice} · Get {totalCredits} Credits
                </>
              )}
            </button>

            <p className="text-center text-xs text-gray-600">
              By upgrading you agree to our{" "}
              <Link href="/terms" className="text-teal-500 hover:text-teal-400 transition-colors">Terms</Link>
              {" "}and{" "}
              <Link href="/privacy" className="text-teal-500 hover:text-teal-400 transition-colors">Privacy Policy</Link>
            </p>
          </div>

          {/* Help */}
          <div className="text-center">
            <p className="text-xs text-gray-600">
              Questions?{" "}
              <a href="mailto:support@sprayscribe.com" className="text-teal-500 hover:text-teal-400 transition-colors">
                support@sprayscribe.com
              </a>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 text-teal-400 animate-spin" />
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
