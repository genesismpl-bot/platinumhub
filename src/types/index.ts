export type Niche = "health" | "wealth" | "spiritual";
export type Platform = "pinterest" | "reddit";
export type AffiliateNetwork = "digistore" | "clickbank";

export interface ProductData {
  id: string;
  name: string;
  niche: Niche;
  affiliateNetwork: AffiliateNetwork;
  affiliateLink: string;
  description: string;
  price: number | null;
  commission: number | null;
  isActive: boolean;
}

export interface PinterestOutput {
  title: string;
  description: string;
  hashtags: string[];
  imagePromptSuggestion: string;
}

export interface RedditOutput {
  title: string;
  body: string;
  suggestedSubreddits: string[];
}

export interface Template {
  id: string;
  name: string;
  description: string;
  niche: Niche;
  platform: Platform;
  generate: (product: ProductData) => PinterestOutput | RedditOutput;
}

export interface GenerateRequest {
  productId: string;
  platform: Platform;
  templateId: string;
  aiEnhance: boolean;
}

export interface GenerateResponse {
  platform: Platform;
  templateId: string;
  templateName: string;
  aiEnhanced: boolean;
  content: PinterestOutput | RedditOutput;
}

// --- New types for beginner features ---

export interface CatalogProduct {
  name: string;
  niche: Niche;
  affiliateNetwork: AffiliateNetwork;
  affiliateLink: string;
  description: string;
  price: number;
  commissionPercent: number;
  commissionAmount: number;
  salesForFiftyPerDay: number;
}

export interface PostingGuide {
  platform: Platform;
  title: string;
  steps: string[];
  warnings: string[];
  tips: string[];
}

export interface DailyRotation {
  productId: string;
  productName: string;
  platform: Platform;
  templateId: string;
  templateName: string;
  niche: Niche;
}

export interface DailyTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  category: "generate-pinterest" | "generate-reddit" | "post-content" | "review";
}

export interface DailyActionPlan {
  date: string;
  tasks: DailyTask[];
  progress: number;
  motivation: {
    avgCommission: number;
    salesPerMonth: number;
    salesPerDay: number;
  };
  todaysPosts: {
    pinterest: boolean;
    reddit: boolean;
  };
  stats: {
    productCount: number;
    postsThisWeek: number;
    totalPosts: number;
  };
}
