import type { Template, ProductData, PinterestOutput } from "@/types";

export const healthPinterestTemplates: Template[] = [
  {
    id: "health-pin-curiosity",
    name: "Curiosity Hook",
    description: "Opens with a question to drive clicks",
    niche: "health",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `What If One Simple Change Could Transform Your Health?`,
      description: `Most people overlook this, but ${p.name} has helped thousands take control of their wellness. If you've been struggling with low energy, stubborn weight, or brain fog — this could be the missing piece. Tap the link to see what's possible.`,
      hashtags: ["#healthtips", "#wellness", "#naturalhealth", "#healthylifestyle", "#selfcare", "#holistichealth", "#healthhacks", "#wellnessjourney"],
      imagePromptSuggestion: `Clean, bright wellness flat lay with green smoothie, supplements, fresh fruits on white marble counter, natural lighting, vertical 2:3 Pinterest format`,
    }),
  },
  {
    id: "health-pin-benefits",
    name: "Benefit List Pin",
    description: "Lists key benefits in a scannable format",
    niche: "health",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `5 Reasons ${p.name} Is Changing Lives`,
      description: `Here's why people can't stop talking about ${p.name}:\n\n1. Supports natural energy all day\n2. Helps with focus and mental clarity\n3. Backed by real science\n4. Easy to add to your daily routine\n5. Thousands of happy customers\n\nSee why it works — link in pin.`,
      hashtags: ["#supplements", "#naturalremedies", "#healthyliving", "#energyboost", "#wellness", "#nutrition", "#healthgoals", "#fitlife"],
      imagePromptSuggestion: `Infographic-style pin with 5 numbered benefits, clean icons, green and white color scheme, bold sans-serif text, vertical 2:3 aspect ratio`,
    }),
  },
  {
    id: "health-pin-warning",
    name: "Warning / Mistake Pin",
    description: "Highlights common mistakes to create urgency",
    niche: "health",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `Stop Making These 3 Health Mistakes`,
      description: `You might be sabotaging your health without knowing it. Most people make these 3 critical mistakes daily — and they wonder why they feel tired, bloated, and stuck. ${p.name} addresses the root cause that most solutions miss. Find out what you're doing wrong.`,
      hashtags: ["#healthmistakes", "#wellnesstips", "#guthealth", "#healthawareness", "#naturalhealing", "#healthtransformation", "#bodyhealth", "#healthcoach"],
      imagePromptSuggestion: `Bold red/white warning-style graphic with "STOP" or caution icon, clean typography, health-themed background, attention-grabbing vertical pin`,
    }),
  },
  {
    id: "health-pin-before-after",
    name: "Transformation Story",
    description: "Before/after narrative to build social proof",
    niche: "health",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `From Exhausted to Energized: A Real Story`,
      description: `"I used to crash every afternoon at 2pm. I tried everything — coffee, naps, energy drinks. Nothing worked until I found ${p.name}. Within weeks, I had steady energy from morning to night." Discover what changed everything.`,
      hashtags: ["#transformation", "#healthjourney", "#beforeandafter", "#energyboost", "#realresults", "#wellnessstory", "#healthsuccess", "#lifestyle"],
      imagePromptSuggestion: `Split-image transformation style, left side muted/tired feel, right side bright/vibrant, clean divider, motivational text overlay, vertical 2:3`,
    }),
  },
];
