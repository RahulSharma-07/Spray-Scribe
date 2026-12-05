import type { Metadata } from "next";
import SupportContent from "./SupportContent";

export const metadata: Metadata = {
  title: "Contact & Support — Spray Scribe",
  description:
    "Need help with Spray Scribe? Browse FAQs, send us a message, or contact our support team. We respond within 24 hours.",
  alternates: { canonical: "https://spray-scribe.vercel.app/support" },
  openGraph: {
    title: "Contact Spray Scribe Support",
    description: "Get help with Spray Scribe AI tools. FAQs and direct contact.",
    url: "https://spray-scribe.vercel.app/support",
    type: "website",
  },
};

export default function SupportPage() {
  return <SupportContent />;
}
