import type { Template, ProductData, RedditOutput } from "@/types";

export const spiritualRedditTemplates: Template[] = [
  {
    id: "spiritual-reddit-experience",
    name: "Spiritual Experience",
    description: "Shares a personal spiritual awakening story",
    niche: "spiritual",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `Something shifted for me recently and I can't fully explain it`,
      body: `This might sound strange, but over the last few weeks I've been experiencing what I can only describe as a spiritual shift.\n\nIt started when I came across ${p.name}. ${p.description || "At first I was skeptical, but the approach resonated with something I'd been feeling."}\n\nSince then:\n- I've been noticing synchronicities everywhere\n- My meditation practice has deepened significantly\n- I feel more aligned with my purpose\n\nI'm not trying to sell anyone on anything — I'm genuinely curious if others have had similar experiences. Has anyone else felt like the universe suddenly "clicked" into place?\n\nWould love to hear your stories.`,
      suggestedSubreddits: ["r/spirituality", "r/Meditation", "r/lawofattraction", "r/awakened", "r/energy_work"],
    }),
  },
  {
    id: "spiritual-reddit-discussion",
    name: "Manifestation Discussion",
    description: "Opens a discussion about manifestation practices",
    niche: "spiritual",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `What manifestation technique has actually worked for you?`,
      body: `I've been exploring different manifestation practices for a while now. Tried visualization, scripting, 369 method, etc.\n\nRecently I discovered ${p.name} which approaches it from a different angle — ${p.description || "focusing on energy frequency alignment rather than just positive thinking"}.\n\nI'm starting to think the specific technique matters less than the underlying energy shift. But I'm curious what's worked for you all?\n\nSpecifically interested in:\n- What technique do you use?\n- How long before you saw results?\n- What was your biggest manifestation success?\n\nNo judgment here — open to all perspectives.`,
      suggestedSubreddits: ["r/lawofattraction", "r/Manifesting", "r/spirituality", "r/NevilleGoddard", "r/manifestation"],
    }),
  },
  {
    id: "spiritual-reddit-resource",
    name: "Spiritual Resource Share",
    description: "Shares product as a spiritual tool or resource",
    niche: "spiritual",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `A resource that deepened my spiritual practice — sharing in case it helps others`,
      body: `I've been on my spiritual journey for several years now and I'm always looking for tools and resources that actually move the needle.\n\nMost of what's out there is surface level, but ${p.name} genuinely surprised me. ${p.description || "It goes deeper than the typical 'think positive' approach."}\n\nWhat I appreciated most:\n- It respects the spiritual process without being preachy\n- The practices are practical, not just theoretical\n- It builds on ancient wisdom in a modern way\n\nJust sharing because it helped me — take it or leave it. What resources have been transformative for your practice?`,
      suggestedSubreddits: ["r/spirituality", "r/Meditation", "r/awakened", "r/energy_work", "r/occult"],
    }),
  },
  {
    id: "spiritual-reddit-angel",
    name: "Angel Numbers / Signs",
    description: "Discusses spiritual signs and synchronicities",
    niche: "spiritual",
    platform: "reddit",
    generate: (p: ProductData): RedditOutput => ({
      title: `Anyone else experiencing an increase in angel numbers and synchronicities lately?`,
      body: `Over the past few weeks, I've been seeing 111, 222, 333, and 444 literally everywhere — clocks, receipts, license plates, you name it.\n\nI started paying more attention to these signs and it led me to ${p.name}. ${p.description || "The timing felt way too perfect to be coincidence."}\n\nI know some people think this is just pattern recognition or confirmation bias, but the frequency and timing of these signs feels significant to me.\n\nIs anyone else going through something similar right now? I've heard that collective energy shifts can cause mass awakenings. Curious what your experience has been.`,
      suggestedSubreddits: ["r/spirituality", "r/Psychic", "r/lawofattraction", "r/Soulnexus", "r/numerology"],
    }),
  },
];
