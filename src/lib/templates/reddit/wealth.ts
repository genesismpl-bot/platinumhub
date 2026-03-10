import type { Template, ProductData, RedditOutput } from "@/types";

export const wealthRedditTemplates: Template[] = [
  {
    id: "wealth-reddit-discovery",
    name: "Income Discovery",
    description: "Shares a new income method in a conversational tone",
    niche: "wealth",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `Found an interesting side income method — ${p.name}. Anyone else tried this?`,
      body: `I've been looking for ways to earn extra income outside my 9-5 and stumbled across ${p.name}.\n\nThe basic idea is ${p.description || "a system for generating income using a specific online method"}.\n\nI've been testing it for a couple weeks now and it seems legit so far. Not getting-rich-overnight type stuff, but a real supplementary income stream.\n\nHas anyone else here tried this or something similar? Curious about other people's results.`,
      suggestedSubreddits: ["r/sidehustle", "r/beermoney", "r/WorkOnline", "r/passive_income", "r/Entrepreneur"],
    }),
  },
  {
    id: "wealth-reddit-breakdown",
    name: "Method Breakdown",
    description: "Explains the income method step by step",
    niche: "wealth",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `Breaking down a method I've been using to earn extra income`,
      body: `I know these posts can be hit or miss, but I want to share something that's actually been working for me.\n\nI started using ${p.name} about a month ago. Here's the basic breakdown:\n\n**What it is:** ${p.description || "An online income system that focuses on automation"}\n\n**Time investment:** About 30-60 minutes to set up, then mostly passive\n\n**Results so far:** Modest but consistent. Not life-changing money yet, but it's real income hitting my account.\n\n**What I like:** Low barrier to entry, doesn't require a ton of technical skills\n\n**What could be better:** Takes some patience to see meaningful results\n\nHappy to answer specific questions if anyone's interested.`,
      suggestedSubreddits: ["r/sidehustle", "r/passive_income", "r/financialindependence", "r/makemoney"],
    }),
  },
  {
    id: "wealth-reddit-question",
    name: "Question Post",
    description: "Asks the community about income opportunities",
    niche: "wealth",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `What's the most underrated online income method you've found?`,
      body: `I've tried a bunch of side hustles — freelancing, dropshipping, surveys — and most of them either take forever or don't scale.\n\nRecently I came across ${p.name} which takes a different approach. ${p.description || "It focuses on leveraging existing systems rather than building everything from scratch."}\n\nStill early days for me but curious — what methods have you all found that actually work? Especially interested in things that don't require massive upfront investment.\n\nBonus points if it's something that can be done alongside a full-time job.`,
      suggestedSubreddits: ["r/sidehustle", "r/Entrepreneur", "r/passive_income", "r/WorkOnline", "r/smallbusiness"],
    }),
  },
  {
    id: "wealth-reddit-value",
    name: "Value-First Post",
    description: "Leads with helpful tips, mentions product naturally",
    niche: "wealth",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `5 lessons I learned trying to build extra income streams`,
      body: `After spending the last year trying different ways to earn extra money, here's what I've learned:\n\n1. **Most "easy money" promises are BS.** If it sounds too good to be true, it usually is.\n\n2. **Consistency beats intensity.** Doing a little every day beats marathon sessions.\n\n3. **Automation is key.** The best methods are the ones that work while you sleep.\n\n4. **Start small, scale what works.** Don't go all-in on anything until you've tested it.\n\n5. **Find systems, not gigs.** Trading time for money doesn't scale.\n\nThe tool that finally clicked for me was ${p.name} — it aligned with points 3-5 above. ${p.description || "It's a system-based approach rather than a hustle."}\n\nWhat lessons have you all learned on your journey?`,
      suggestedSubreddits: ["r/Entrepreneur", "r/sidehustle", "r/financialindependence", "r/selfimprovement"],
    }),
  },
];
