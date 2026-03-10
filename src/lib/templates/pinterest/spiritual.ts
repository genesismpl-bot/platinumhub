import type { Template, ProductData, PinterestOutput } from "@/types";

export const spiritualPinterestTemplates: Template[] = [
  {
    id: "spiritual-pin-divine-timing",
    name: "Divine Timing Pin",
    description: "Angel number / divine timing hook with spiritual CTA",
    niche: "spiritual",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `Your Angels Are Sending You a Sign Right Now`,
      description: `Have you been seeing repeated numbers? Feeling a pull toward something new? This is not a coincidence. The universe is aligning to bring ${p.name} into your life at this exact moment. Tap into your divine potential and discover what's been waiting for you.`,
      hashtags: ["#manifestation", "#angelnumbers", "#divinetiming", "#spiritualawakening", "#abundance", "#lawofattraction", "#universe", "#highervibration"],
      imagePromptSuggestion: `Ethereal golden light rays streaming through clouds, soft bokeh, angel wings silhouette, spiritual aesthetic, warm tones, vertical 2:3`,
    }),
  },
  {
    id: "spiritual-pin-abundance",
    name: "Abundance Activation",
    description: "Wealth manifestation angle for spiritual products",
    niche: "spiritual",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `Unlock Your Abundance Code Today`,
      description: `Most people block their own abundance without realizing it. ${p.name} reveals the ancient activation technique that shifts your energy frequency to attract wealth, love, and purpose. Your transformation starts now.`,
      hashtags: ["#abundancemindset", "#manifestwealth", "#spiritualwealth", "#energyhealing", "#wealthactivation", "#attractabundance", "#highfrequency", "#universalguidance"],
      imagePromptSuggestion: `Golden mandala pattern on deep purple background, sacred geometry, abundance symbols, glowing energy, mystical aesthetic, vertical 2:3`,
    }),
  },
  {
    id: "spiritual-pin-protection",
    name: "Spiritual Protection",
    description: "Protection / shielding angle for spiritual niche",
    niche: "spiritual",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `Are You Spiritually Protected? Most People Aren't`,
      description: `Negative energy is everywhere — toxic people, stressful environments, unseen forces draining your light. ${p.name} provides the spiritual shield you need to stay protected, grounded, and aligned with your highest self.`,
      hashtags: ["#spiritualprotection", "#energyshield", "#lightworker", "#negativeenergy", "#spiritualwarrior", "#auracleansing", "#protection", "#divineshield"],
      imagePromptSuggestion: `Glowing protective aura around meditation figure, deep blue and violet tones, energy shield effect, cosmic background, vertical 2:3`,
    }),
  },
  {
    id: "spiritual-pin-prophecy",
    name: "Prophecy / Revelation",
    description: "Prophetic messaging for high-urgency spiritual hooks",
    niche: "spiritual",
    platform: "pinterest",
    generate: (p: ProductData): PinterestOutput => ({
      title: `A Message Was Meant to Find You Today`,
      description: `You were guided here for a reason. The universe has been preparing you for this moment, and ${p.name} is the key to unlocking what comes next. Don't ignore this sign — your spiritual breakthrough is closer than you think.`,
      hashtags: ["#spiritualmessage", "#prophecy", "#divineplan", "#spiritualjourney", "#awakening", "#cosmicguidance", "#soulpurpose", "#destiny"],
      imagePromptSuggestion: `Ancient scroll or book with glowing light emanating, mystical atmosphere, deep gold and amber tones, dramatic lighting, vertical 2:3`,
    }),
  },
];
