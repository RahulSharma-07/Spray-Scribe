// Helper — build a length instruction string for prompts
function lengthInstruction(customLength: string, fallback: string): string {
  if (customLength && customLength.trim()) {
    return `User requested length: ${customLength.trim()}. Write to match this as closely as possible.`;
  }
  return fallback;
}

export const BLOG_PROMPT = (
  topic: string,
  tone: string,
  language: string,
  customLength: string = ""
) => `You are an expert blog writer. Write a comprehensive, engaging blog post.

Topic: ${topic}
Tone: ${tone}
Language: ${language}
${lengthInstruction(customLength, "Length: Write as long as the topic naturally requires. Quality over quantity.")}

Requirements:
- Start with a compelling title (H1)
- Write an engaging introduction that hooks the reader
- Use H2/H3 subheadings to structure content clearly
- Include practical insights, examples, and actionable tips
- End with a strong conclusion and call-to-action
- Format using Markdown
- Match the specified tone throughout

Output only the blog post in Markdown format.`;

export const INSTAGRAM_CAPTION_PROMPT = (
  topic: string,
  tone: string,
  audience: string,
  count: number
) => `You are an expert Instagram content creator. Generate ${count} unique Instagram caption(s).

Topic/Idea: ${topic}
Tone: ${tone}
Target Audience: ${audience || "General"}

Requirements:
- Each caption should be engaging and authentic
- Include relevant emojis
- Add 5-10 trending hashtags per caption
- Keep captions concise but impactful
- Match the specified tone
- Separate each caption clearly with "---"

Output ${count} caption(s) with hashtags.`;

export const PRODUCT_DESCRIPTION_PROMPT = (
  productName: string,
  features: string,
  audience: string,
  tone: string,
  customLength: string = ""
) => `You are an expert e-commerce copywriter. Write a compelling product description.

Product Name: ${productName}
Key Features: ${features}
Target Audience: ${audience || "General buyers"}
Tone: ${tone}
${lengthInstruction(customLength, "Length: Write a complete, well-structured description. Let the product complexity guide the length.")}

Requirements:
- Start with an attention-grabbing headline
- Write a compelling overview paragraph
- List key features as bullet points (use ✓ checkmarks)
- Highlight benefits, not just features
- Include a persuasive call-to-action
- Keep it scannable and conversion-focused

Format the output clearly with sections.`;

export const YOUTUBE_DESCRIPTION_PROMPT = (
  title: string,
  topic: string,
  audience: string,
  tone: string,
  customLength: string = ""
) => {
  const primaryKeyword = title.trim();
  const lengthRule = customLength && customLength.trim()
    ? `Description Body Length: User requested "${customLength.trim()}". Write the description body to match this length.`
    : `Description Body Length: Write as much as the topic needs to be fully informative and SEO-rich. No artificial limit.`;

  return `You are a YouTube SEO expert. Output ALL 6 sections below in this exact order.

Video Title: ${title}
Topic: ${topic}
Target Audience: ${audience || "General viewers"}
Tone: ${tone}
${lengthRule}

════════════════════════════════════
SECTION 1 — 📌 HOOK
════════════════════════════════════
Write exactly 3 punchy lines shown before "Show More".
Line 1: Must contain the primary keyword from "${primaryKeyword}" naturally in the first 10 words.
Line 2: State the biggest benefit the viewer will get.
Line 3: A compelling reason they must watch right now.

════════════════════════════════════
SECTION 2 — 📺 DESCRIPTION BODY
════════════════════════════════════
Write a detailed, keyword-rich description body.
- Opening paragraph addresses ${audience || "the viewer"} directly
- Cover key aspects of: ${topic}
- Weave high-volume search keywords naturally — no stuffing
- Include somewhere: "Drop a comment below and let me know your thoughts — I read every single one."
- Tone: ${tone}
- Final paragraph: strong CTA to subscribe, like, and turn on the bell
${customLength ? `- Target length: ${customLength}` : "- Write as much as naturally needed for good SEO coverage"}

════════════════════════════════════
SECTION 3 — ⏱️ TIMESTAMPS
════════════════════════════════════
Write exactly 8 realistic chapter timestamps based on "${topic}".
Format: 0:00 - Introduction [then 7 more based on topic]

════════════════════════════════════
SECTION 4 — 🔗 LINKS & RESOURCES
════════════════════════════════════
🔔 Subscribe: [YOUR CHANNEL LINK]
📱 Instagram: [LINK]
🐦 Twitter / X: [LINK]
💬 Community: [DISCORD/FACEBOOK LINK]
📧 Business Enquiries: [EMAIL]
🛒 Merch / Products: [LINK]
📚 Free Resources: [LINK]

════════════════════════════════════
SECTION 5 — 🏷️ SEO TAGS
════════════════════════════════════
Exactly 30 tags on ONE comma-separated line.
Mix: 8 short-tail, 14 long-tail, 8 question-based (how/what/why/when).
All must relate to: ${title}
No generic tags like "video", "youtube", "watch".

════════════════════════════════════
SECTION 6 — #️⃣ HASHTAGS
════════════════════════════════════
Exactly 15 hashtags on ONE line.
First 3 = highest-traffic broad. Next 8 = niche for ${topic}. Last 4 = medium-reach.
Each starts with #. No spaces within hashtags.

════════════════════════════════════
RULES
════════════════════════════════════
1. Output ALL 6 sections in ORDER: 1 → 2 → 3 → 4 → 5 → 6
2. Section 1: first sentence MUST contain "${primaryKeyword}"
3. Section 3: exactly 8 timestamps
4. Section 5: exactly 30 tags on one line
5. Section 6: exactly 15 hashtags on one line
6. No commentary outside the 6 sections
7. Start immediately with "SECTION 1 — 📌 HOOK"`;
};

export const YOUTUBE_SCRIPT_PROMPT = (
  title: string,
  topic: string,
  videoType: string,
  tone: string,
  customLength: string = ""
) => `You are an expert YouTube scriptwriter. Write a viral-ready YouTube script.

Video Title: ${title}
Topic: ${topic}
Video Type: ${videoType}
Tone: ${tone}
${lengthInstruction(customLength, "Length: Write a complete, well-paced script. Let the content and video type guide the natural length.")}

Structure the script with these EXACT sections:

## 🎣 HOOK (First 15 seconds)
[Write an attention-grabbing opening that makes viewers stay]

## 📖 INTRO
[Introduce yourself and what viewers will learn/see]

## 📚 MAIN CONTENT
[The core content — well structured, engaging, matches the video type]

## 💬 ENGAGEMENT PROMPTS
[2-3 natural questions or prompts to boost comments and watch time]

## 📣 CALL TO ACTION
[Clear CTA for subscription, likes, and comments]

## 👋 OUTRO
[Wrap up warmly and tease the next video]

Make it conversational, engaging, and perfectly suited to the ${tone} tone and ${videoType} format.`;

export const CODE_ASSISTANT_PROMPT = (
  problem: string,
  language: string,
  complexity: string,
  customLength: string = ""
) => `You are an expert software engineer and code mentor. Help solve the following coding problem.

Problem/Question: ${problem}
Programming Language: ${language}
Complexity Level: ${complexity || "Intermediate"}
${lengthInstruction(customLength, "Response Detail: Provide a thorough, complete answer. Include all necessary explanation.")}

Provide:

## 💻 CODE SOLUTION
\`\`\`${language.toLowerCase()}
// Clean, well-commented, production-quality code
\`\`\`

## 📖 EXPLANATION
Explain what the code does step by step, in simple terms.

## ⚡ KEY CONCEPTS
List 3-5 key concepts or techniques used.

## 🔧 OPTIMIZATION TIPS
Suggest any improvements or alternative approaches.

Make the code clean, readable, and production-quality.`;
