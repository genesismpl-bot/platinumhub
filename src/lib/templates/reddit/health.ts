import type { Template, ProductData, RedditOutput } from "@/types";

export const healthRedditTemplates: Template[] = [
  {
    id: "health-reddit-personal",
    name: "Personal Experience",
    description: "First-person story about health discovery",
    niche: "health",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `Has anyone tried ${p.name}? My experience after 30 days`,
      body: `I've been dealing with low energy and brain fog for a while now and decided to give ${p.name} a try after reading about it.\n\nHere's what I noticed after about a month:\n\n- Energy levels are noticeably more stable throughout the day\n- Less afternoon crashes\n- Felt more focused during work\n\nI'm not saying it's a miracle cure or anything, but I wanted to share my experience. Has anyone else tried this? Would love to hear other perspectives.\n\n*Always consult your healthcare provider before starting any new supplement.*`,
      suggestedSubreddits: ["r/Supplements", "r/nutrition", "r/Nootropics", "r/HealthyFood", "r/biohacking"],
    }),
  },
  {
    id: "health-reddit-discussion",
    name: "Discussion Starter",
    description: "Asks a question to spark community discussion",
    niche: "health",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `What's your experience with natural approaches to [health concern]?`,
      body: `I've been researching natural health approaches and came across ${p.name}. The concept behind it is interesting — ${p.description || "it takes a different approach to wellness than most products I've seen"}.\n\nI'm curious what this community thinks. Has anyone here explored similar approaches? What worked and what didn't?\n\nLooking for genuine experiences, not just marketing hype.`,
      suggestedSubreddits: ["r/AlternativeHealth", "r/Supplements", "r/wellness", "r/health", "r/AskDocs"],
    }),
  },
  {
    id: "health-reddit-resource",
    name: "Resource Share",
    description: "Shares product as a helpful resource",
    niche: "health",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `Resource I found helpful for improving daily energy and focus`,
      body: `I know there are tons of products out there claiming to help with energy, focus, etc. Most of them are garbage, honestly.\n\nBut I recently came across ${p.name} and it's been genuinely useful for me. The approach is different — ${p.description || "rather than just stimulants, it focuses on addressing underlying issues"}.\n\nFigured I'd share in case anyone else is looking for options. Happy to answer questions about my experience with it.\n\nFull disclosure: just a user sharing what worked for me, not affiliated.`,
      suggestedSubreddits: ["r/Supplements", "r/productivity", "r/selfimprovement", "r/LifeProTips"],
    }),
  },
  {
    id: "health-reddit-research",
    name: "Research Angle",
    description: "Leads with science/research for credibility",
    niche: "health",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `Interesting research on natural approaches to wellness — worth looking into?`,
      body: `Been going down a rabbit hole on natural health solutions and found some interesting studies related to what ${p.name} is based on.\n\nThe basic premise is that most health issues stem from root causes we tend to ignore, and conventional approaches often just treat symptoms.\n\nWhat caught my attention was the methodology behind ${p.name} — ${p.description || "it takes an evidence-informed approach that seemed more rigorous than most products in this space"}.\n\nAnyone here more knowledgeable about this area? Would love to hear informed opinions.`,
      suggestedSubreddits: ["r/ScientificNutrition", "r/Supplements", "r/Nootropics", "r/EvidenceBasedHealth"],
    }),
  },
];
