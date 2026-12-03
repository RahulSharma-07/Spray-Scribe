/**
 * Razorpay server-side client.
 * Loaded only on the server at runtime — never bundled by webpack.
 * Falls back to a no-op stub so the build passes even if the
 * razorpay npm package is unavailable during the webpack compile step.
 */

export type RazorpayOrder = {
  id: string;
  amount: number | string;
  currency: string;
};

export interface RazorpayClient {
  orders: {
    create(opts: {
      amount: number;
      currency: string;
      receipt: string;
    }): Promise<RazorpayOrder>;
  };
}

function createRazorpayClient(): RazorpayClient {
  // Guard: never run on the browser
  if (typeof window !== "undefined") {
    return createStub("Cannot use Razorpay on the client.");
  }

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    console.warn("[Razorpay] RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET not set. Payments disabled.");
    return createStub("Razorpay environment variables not configured.");
  }

  try {
    // Dynamic require keeps webpack from resolving this at bundle-time.
    // 'serverExternalPackages' in next.config.ts is the primary guard;
    // this try/catch is the safety net.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Razorpay = require("razorpay");
    return new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    }) as RazorpayClient;
  } catch (err) {
    console.error("[Razorpay] Failed to load razorpay package:", err);
    return createStub("razorpay package failed to load.");
  }
}

function createStub(reason: string): RazorpayClient {
  return {
    orders: {
      create: async () => {
        throw new Error(`[Razorpay] ${reason}`);
      },
    },
  };
}

const razorpay = createRazorpayClient();
export default razorpay;
