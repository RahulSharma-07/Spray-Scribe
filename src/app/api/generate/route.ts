import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import groq from "@/lib/gemini";
import {
  BLOG_PROMPT, INSTAGRAM_CAPTION_PROMPT, PRODUCT_DESCRIPTION_PROMPT,
  YOUTUBE_DESCRIPTION_PROMPT, YOUTUBE_SCRIPT_PROMPT, CODE_ASSISTANT_PROMPT
} from "@/lib/prompts";
import { TOOL_CREDITS } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const userEmail = session.user.email!;
    const body = await req.json();
    const { toolType, input } = body;

    if (!toolType || !input) {
      return NextResponse.json({ error: "Missing toolType or input" }, { status: 400 });
    }

    // Look up user by ID first, fall back to email if not found (handles session/DB mismatch)
    let user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, credits: true } });
    if (!user && userEmail) {
      user = await prisma.user.findUnique({ where: { email: userEmail }, select: { id: true, credits: true } });
    }
    const creditsNeeded = TOOL_CREDITS[toolType] ?? 1;

    if (!user) {
      return NextResponse.json({ error: "User not found. Please log out and log in again." }, { status: 404 });
    }

    if (user.credits < creditsNeeded) {
      return NextResponse.json(
        { error: `Insufficient credits. You have ${user.credits} but need ${creditsNeeded}.` },
        { status: 402 }
      );
    }

    // Use the real DB user ID for all subsequent operations
    const dbUserId = user.id;

    // Build prompt
    let prompt = "";
    let title = "";

    switch (toolType) {
      case "BLOG_GENERATOR":
        prompt = BLOG_PROMPT(input.topic, input.tone, input.language, input.customLength ?? "");
        title = `Blog: ${input.topic}`;
        break;
      case "INSTAGRAM_CAPTION":
        prompt = INSTAGRAM_CAPTION_PROMPT(input.topic, input.tone, input.audience, input.count);
        title = `Caption: ${input.topic}`;
        break;
      case "PRODUCT_DESCRIPTION":
        prompt = PRODUCT_DESCRIPTION_PROMPT(input.productName, input.features, input.audience, input.tone, input.customLength ?? "");
        title = `Product: ${input.productName}`;
        break;
      case "YOUTUBE_DESCRIPTION":
        prompt = YOUTUBE_DESCRIPTION_PROMPT(input.title, input.topic, input.audience, input.tone, input.customLength ?? "");
        title = `YouTube: ${input.title}`;
        break;
      case "YOUTUBE_SCRIPT":
        prompt = YOUTUBE_SCRIPT_PROMPT(input.title, input.topic, input.videoType, input.tone, input.customLength ?? "");
        title = `Script: ${input.title}`;
        break;
      case "CODE_ASSISTANT":
        prompt = CODE_ASSISTANT_PROMPT(input.problem, input.language, input.complexity, input.customLength ?? "");
        title = `Code: ${input.problem.slice(0, 50)}`;
        break;
      default:
        return NextResponse.json({ error: "Invalid tool type" }, { status: 400 });
    }

    // Call Groq — use 4000 tokens for all tools (no fixed limits since user controls length)
    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL ?? "qwen/qwen3.8-27b",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 4000,
    });
    const output = completion.choices[0]?.message?.content ?? "";

    // Deduct credits & log usage (atomic-ish)
    await prisma.$transaction([
      prisma.user.update({
        where: { id: dbUserId },
        data: { credits: { decrement: creditsNeeded } },
      }),
      prisma.usageLog.create({
        data: { userId: dbUserId, toolType, credits: creditsNeeded },
      }),
    ]);

    // Save content to library
    const content = await prisma.generatedContent.create({
      data: { userId: dbUserId, toolType, title, input, output, isSaved: true },
    });

    return NextResponse.json({
      success: true,
      output,
      contentId: content.id,
      creditsUsed: creditsNeeded,
      creditsRemaining: user.credits - creditsNeeded,
    });

  } catch (error: any) {
    console.error("Generate error:", error);
    if (error?.code === "insufficient_quota" || error?.status === 429) {
      return NextResponse.json({ error: "AI service quota exceeded. Please try again later." }, { status: 503 });
    }
    if (error?.status === 401 || error?.status === 403) {
      return NextResponse.json({ error: "Invalid API key. Please contact admin." }, { status: 503 });
    }
    return NextResponse.json({ error: `Failed to generate content: ${error.message || 'Unknown error'}` }, { status: 500 });
  }
}
