"use client";

import Link from "next/link";
import { CreditCard, ArrowLeft, Clock } from "lucide-react";

export default function CheckoutPage() {
  return (
    <div className="max-w-lg mx-auto text-center py-24 space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mx-auto">
        <CreditCard className="w-8 h-8 text-teal-400" />
      </div>
      <div>
        <h1 className="font-display text-3xl font-black text-white mb-3">
          Payments Coming Soon
        </h1>
        <p className="text-gray-400 leading-relaxed">
          Online payment integration is currently being set up.
          In the meantime, contact us directly to upgrade your plan and get more credits.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 hover:border-white/20 text-white text-sm font-semibold transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
        <a
          href="mailto:support@sprayscribe.com"
          className="inline-flex items-center gap-2 px-6 py-3 btn-gradient rounded-xl text-white text-sm font-semibold shadow-lg"
        >
          Contact to Upgrade
        </a>
      </div>
      <p className="text-xs text-gray-600 flex items-center justify-center gap-1.5">
        <Clock className="w-3 h-3" /> Payment gateway integration coming soon
      </p>
    </div>
  );
}
