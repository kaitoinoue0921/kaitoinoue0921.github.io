export type HumanHubLayerId = 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6' | 'L7' | 'L8';

export interface HumanHubLayer {
  id: HumanHubLayerId;
  name: string;
  short: string;
  desc: string;
}

export interface BookPrinciple {
  no: string;
  name: string;
  core: string;
  details: string[];
  defense: string;
}

export interface BookBaseMechanism {
  title: string;
  pros: string;
  cons: string;
  note: string;
}

export interface BookFaqItem {
  q: string;
  a: string;
}

export interface BookSeoMetadata {
  metaTitle: string;
  metaDescription: string;
  targetKeywords: string[];
  faq: BookFaqItem[];
}

export interface BookRecord {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  translator: string;
  publisher: string;
  releaseDate: string;
  releaseLabel: string;
  editionNote: string;
  isbn13: string;
  isbn10: string;
  priceYenTaxIncluded: number;
  pages: number;
  category: string;
  audience: string;
  recommendedRank: number;
  estimatedReadMin: number;
  humanHubLayers: HumanHubLayerId[];
  summary3: [string, string, string];
  baseMechanism: BookBaseMechanism | null;
  principles: BookPrinciple[];
  useCases: string[];
  caution: string;
  seo: BookSeoMetadata;
  affiliateUrls: {
    amazonTemplate: string;
    rakutenSearchTemplate: string;
  };
}

export interface RoadmapStep {
  bookId: string;
  reason: string;
}

export interface Roadmap {
  id: string;
  title: string;
  desc: string;
  badge: string;
  color: string;
  steps: RoadmapStep[];
}

export interface AffiliateDefaults {
  amazonTagPlaceholder: string;
  rakutenIdPlaceholder: string;
  audibleUrlPlaceholder: string;
  disclosureText: string;
  linkRelAttribute: string;
}

export interface BooksCatalog {
  schemaVersion: string;
  source: string;
  updatedAt: string;
  privacyBoundary: string;
  affiliateDefaults: AffiliateDefaults;
  humanHubLayers: HumanHubLayer[];
  roadmaps: Roadmap[];
  books: BookRecord[];
}
