import type { Metadata } from "next";
import SignupContent from "./SignupContent";

export const metadata: Metadata = {
  title: "Sign Up Free — Spray Scribe | AI Content Generator",
  description:
    "Create a free Spray Scribe account and get 10 AI credits instantly. No credit card required. Generate blogs, captions, YouTube descriptions and more with AI.",
  alternates: { canonical: "https://spray-scribe.vercel.app/signup" },
  openGraph: {
    title: "Sign Up Free — Spray Scribe",
    description: "Get 10 free AI credits on signup. No credit card needed. Start generating content in seconds.",
    url: "https://spray-scribe.vercel.app/signup",
    type: "website",
  },
};

export default function SignupPage() {
  return <SignupContent />;
}
