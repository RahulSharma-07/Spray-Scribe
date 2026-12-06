import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId    = (session.user as any).id as string;
    const userEmail = session.user.email!;

    const body = await req.json();
    const { plan: planKey, couponId, finalPrice, totalCredits } = body;

    // Validate plan
    if (!["pro", "enterprise"].includes(planKey)) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }
    if (typeof totalCredits !== "number" || totalCredits <= 0) {
      return NextResponse.json({ error: "Invalid credits value" }, { status: 400 });
    }

    const planEnum = planKey === "pro" ? "PRO" : "ENTERPRISE";

    // Look up real user (session ID may be stale after DB switch)
    let user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) user = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) {
      return NextResponse.json({ error: "User not found. Please log out and log back in." }, { status: 404 });
    }

    const dbUserId = user.id;

    // If coupon provided — validate it one more time server-side before applying
    if (couponId) {
      const coupon = await prisma.coupon.findUnique({
        where:   { id: couponId },
        include: { redemptions: { where: { userId: dbUserId } } },
      });

      if (!coupon) {
        return NextResponse.json({ error: "Coupon not found" }, { status: 400 });
      }
      if (!coupon.isActive) {
        return NextResponse.json({ error: "Coupon is no longer active" }, { status: 400 });
      }
      if (coupon.expiresAt && coupon.expiresAt < new Date()) {
        return NextResponse.json({ error: "Coupon has expired" }, { status: 400 });
      }
      if (coupon.maxUses !== null && coupon.usedCount >= coupon.maxUses) {
        return NextResponse.json({ error: "Coupon has reached its usage limit" }, { status: 400 });
      }
      if (coupon.redemptions.length > 0) {
        return NextResponse.json({ error: "You have already used this coupon" }, { status: 400 });
      }
    }

    // Run everything in a single atomic transaction
    await prisma.$transaction(async (tx) => {
      // 1. Upgrade plan and add credits
      await tx.user.update({
        where: { id: dbUserId },
        data: {
          plan:    planEnum,
          credits: { increment: totalCredits },
        },
      });

      // 2. Record the transaction
      await tx.transaction.create({
        data: {
          userId:        dbUserId,
          amount:        finalPrice ?? 0,
          currency:      "INR",
          status:        "paid",
          type:          "subscription",
          paymentMethod: "manual",
        },
      });

      // 3. Upsert subscription record
      const existingSub = await tx.subscription.findFirst({ where: { userId: dbUserId } });
      if (existingSub) {
        await tx.subscription.update({
          where: { id: existingSub.id },
          data: {
            plan:               planEnum,
            status:             "active",
            currentPeriodStart: new Date(),
            currentPeriodEnd:   new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          },
        });
      } else {
        await tx.subscription.create({
          data: {
            userId:             dbUserId,
            plan:               planEnum,
            status:             "active",
            currentPeriodStart: new Date(),
            currentPeriodEnd:   new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          },
        });
      }

      // 4. Record coupon redemption if one was used
      if (couponId) {
        const alreadyRedeemed = await tx.couponRedemption.findUnique({
          where: { couponId_userId: { couponId, userId: dbUserId } },
        });
        if (!alreadyRedeemed) {
          await tx.couponRedemption.create({
            data: { couponId, userId: dbUserId },
          });
          await tx.coupon.update({
            where: { id: couponId },
            data:  { usedCount: { increment: 1 } },
          });
        }
      }

      // 5. Activity log
      await tx.activityLog.create({
        data: {
          userId:  dbUserId,
          action:  "PLAN_UPGRADE",
          details: `Upgraded to ${planEnum} · ${totalCredits} credits added · ₹${finalPrice ?? 0} paid${couponId ? " · coupon applied" : ""}`,
        },
      });
    });

    // Return fresh credits + plan for session update
    const updated = await prisma.user.findUnique({
      where:  { id: dbUserId },
      select: { credits: true, plan: true },
    });

    return NextResponse.json({
      success:  true,
      credits:  updated?.credits,
      plan:     updated?.plan,
      message:  `Successfully upgraded to ${planEnum}`,
    });

  } catch (error: any) {
    console.error("[Checkout] Purchase error:", error);
    return NextResponse.json(
      { error: error.message ?? "Payment processing failed. Please try again." },
      { status: 500 }
    );
  }
}
