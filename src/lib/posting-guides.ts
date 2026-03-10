import type { PostingGuide, Platform } from "@/types";

const POSTING_GUIDES: Record<Platform, PostingGuide> = {
  pinterest: {
    platform: "pinterest",
    title: "How to Post This on Pinterest",
    steps: [
      "Log in to your Pinterest account (create a free Business account if you don't have one yet).",
      "Click the \"+\" button at the top and select \"Create Pin\".",
      "Upload an eye-catching image. Use Canva (free) to create a vertical 1000×1500px pin — search for \"Pinterest Pin\" templates.",
      "Copy the Pin Title from above and paste it into the \"Title\" field.",
      "Copy the Description and paste it into the \"Description\" field. Your affiliate link should be in the description.",
      "Paste your affiliate link into the \"Destination link\" field at the top.",
      "Copy the hashtags and add them at the end of your description.",
      "Choose a relevant board to save it to (create boards like \"Health Tips\", \"Money Making Ideas\", or \"Spiritual Growth\").",
      "Click \"Publish\" — Pinterest will show your pin to users over the next 2-4 weeks automatically!",
    ],
    warnings: [
      "Don't post more than 10-15 pins per day — Pinterest will flag your account as spam.",
      "Space out your pins — wait at least 30 minutes between each pin.",
      "Never post the exact same pin twice. Always change the image or description slightly.",
      "Avoid aggressive sales language like \"BUY NOW\" or \"LIMITED TIME\" — Pinterest prefers helpful, inspirational content.",
      "If your account is new, start with 3-5 pins per day for the first 2 weeks, then gradually increase.",
    ],
    tips: [
      "The best posting times are 8-11 PM and 2-4 PM in your target audience's timezone.",
      "Vertical images (taller than wide) get 50% more engagement on Pinterest.",
      "Add text overlay to your images — pins with text get more saves and clicks.",
      "Create 3-5 different pin designs for the same product to maximize reach.",
      "Join group boards in your niche — they have larger audiences and give your pins more visibility.",
      "Use Pinterest Trends (trends.pinterest.com) to find what's popular in your niche right now.",
    ],
  },
  reddit: {
    platform: "reddit",
    title: "How to Post This on Reddit",
    steps: [
      "Log in to your Reddit account (your account should be at least 7 days old with some comment karma).",
      "Go to one of the suggested subreddits listed above.",
      "IMPORTANT: Read the subreddit rules in the sidebar before posting — every subreddit has different rules.",
      "Click \"Create Post\" and select the \"Text\" post type.",
      "Copy the Title from above and paste it. Make it sound natural and conversational.",
      "Copy the Body text and paste it into the post body. Edit it slightly to sound like your own words.",
      "DO NOT put your affiliate link in the post body — this will get you banned immediately.",
      "Submit your post and wait for engagement (comments, upvotes).",
      "After getting some genuine responses (30+ minutes), add a helpful comment mentioning the product with your link.",
      "Reply to other comments genuinely — the more you engage, the more visible your post becomes.",
    ],
    warnings: [
      "NEVER post affiliate links directly in the post title or body — you will be banned instantly.",
      "Don't post the same content to multiple subreddits at once — Reddit calls this \"spam\" and will suspend your account.",
      "Most subreddits require minimum account age (7-30 days) and karma to post. Build karma first by commenting helpfully.",
      "Avoid obvious sales language. Reddit users hate being sold to — be helpful and genuine first.",
      "Don't post more than 1-2 promotional posts per week across all of Reddit. The 90/10 rule: 90% helpful content, 10% promotion.",
      "If a moderator removes your post, DO NOT repost it. Read the rules and try a different approach next time.",
    ],
    tips: [
      "The best posting times on Reddit are weekday mornings (9-11 AM EST) when traffic is highest.",
      "Spend your first week just commenting helpfully on other posts to build karma and credibility.",
      "Ask genuine questions in your posts — Reddit loves discussion and will upvote questions they find interesting.",
      "Use a \"bridge page\" or blog post between Reddit and your affiliate link for better conversions and rule compliance.",
      "Sort by \"Hot\" in your target subreddit to see what type of posts get upvoted — match that style.",
      "Respond to every comment on your post within the first hour — this signals to Reddit that it's an engaging post.",
    ],
  },
};

export function getPostingGuide(platform: Platform): PostingGuide {
  return POSTING_GUIDES[platform];
}
