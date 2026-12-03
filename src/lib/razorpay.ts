// Razorpay is excluded from webpack bundling via serverExternalPackages in next.config.ts
// This file is only executed at runtime on the server, never bundled by webpack.

// eslint-disable-next-line @typescript-eslint/no-var-requires
const RazorpaySDK = typeof window === "undefined" ? (() => {
  try { return require("razorpay"); } catch { return null; }
})() : null;

class RazorpayStub {
  orders = {
    create: async (_opts: any) => {
      throw new Error("Razorpay not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.");
    },
  };
}

const razorpay: any = RazorpaySDK
  ? new RazorpaySDK({
      key_id:     process.env.RAZORPAY_KEY_ID ?? "",
      key_secret: process.env.RAZORPAY_KEY_SECRET ?? "",
    })
  : new RazorpayStub();

export default razorpay;
