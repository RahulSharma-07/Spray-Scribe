import type { Metadata } from "next";
import LoginContent from "./LoginContent";

export const metadata: Metadata = {
  title: "Sign In — Spray Scribe",
  description:
    "Sign in to your Spray Scribe account and start generating AI content. Access your dashboard, tools, and content library.",
  alternates: { canonical: "https://spray-scribe.vercel.app/login" },
  robots: { index: true, follow: false },
};

export default function LoginPage() {
  return <LoginContent />;
}
