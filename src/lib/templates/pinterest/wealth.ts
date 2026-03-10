import type { Template, ProductData, PinterestOutput } from "@/types";

export const wealthPinterestTemplates: Template[] = [
  {
    id: "wealth-pin-secret",
    name: "Hidden Secret Pin",
    description: "Positions the product as an insider discovery",
    niche: "wealth",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `The Income Method Most People Will Never Know About`,
      description: `While most people trade time for money, a small group is using ${p.name} to build income differently. This isn't about working harder — it's about working smarter with a system that does the heavy lifting. See how it works.`,
      hashtags: ["#passiveincome", "#makemoneyonline", "#sidehustle", "#financialfreedom", "#wealthbuilding", "#moneytips", "#incomestreams", "#entrepreneur"],
      imagePromptSuggestion: `Dark luxury aesthetic, gold text on black background, money/wealth symbols, clean modern typography, vertical 2:3 Pinterest format`,
    }),
  },
  {
    id: "wealth-pin-daily-payouts",
    name: "Daily Payouts Hook",
    description: "Emphasizes speed and frequency of earnings",
    niche: "wealth",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `Get Paid Daily — Here's How People Are Doing It`,
      description: `Imagine checking your phone and seeing payments hit your account every single day. ${p.name} shows you the exact system that makes this possible — no tech skills, no huge startup cost. Tap to learn the method.`,
      hashtags: ["#dailypay", "#onlineincome", "#workfromhome", "#moneyhacks", "#financiallyfree", "#earnmoney", "#cashflow", "#wealthmindset"],
      imagePromptSuggestion: `Phone screen showing payment notifications, green money aesthetic, clean UI mockup style, dark background, vertical 2:3 format`,
    }),
  },
  {
    id: "wealth-pin-comparison",
    name: "Old Way vs New Way",
    description: "Contrasts traditional income with the new method",
    niche: "wealth",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `Why Smart People Are Ditching the 9-5`,
      description: `Old way: Work 40+ hours, wait 2 weeks for a paycheck, hope for a raise.\n\nNew way: Use ${p.name} to build automated income streams that pay you on your schedule. The game has changed — make sure you're playing the right one.`,
      hashtags: ["#quitmy9to5", "#onlinebusiness", "#financialindependence", "#makemoney", "#wealthcreation", "#hustle", "#moneygoals", "#freedom"],
      imagePromptSuggestion: `Split comparison graphic: left side gray/corporate office, right side laptop on beach/freedom, bold divider, modern clean design, vertical 2:3`,
    }),
  },
  {
    id: "wealth-pin-proof",
    name: "Social Proof Pin",
    description: "Highlights results and testimonials",
    niche: "wealth",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `"I Made My First $500 in 48 Hours" — Real User`,
      description: `Thousands of people have already started using ${p.name} to generate extra income. Real people. Real results. No gimmicks. If you've been looking for something that actually works, this is your sign. See the proof.`,
      hashtags: ["#testimonial", "#makemoneyfast", "#proofofconcept", "#onlineearnings", "#successstory", "#incomeproof", "#sideincome", "#motivated"],
      imagePromptSuggestion: `Screenshot-style testimonial card on dark background, green accent colors, earnings numbers highlighted, clean sans-serif type, vertical 2:3`,
    }),
  },
];
