export interface NavLink {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface CtaLink {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface SolutionCard {
  readonly name: string;
  readonly description: string;
  readonly href: string;
  readonly logoSrc: string;
  readonly mockSrc: string;
}

export interface ShowcaseCard {
  readonly eyebrow: string;
  readonly title: string;
  readonly accent: string;
  readonly description: string;
  readonly href: string;
}

export interface StoryCard {
  readonly title: string;
  readonly date: string;
  readonly category: string;
  readonly href: string;
  readonly externalHref?: string;
  readonly summary?: string;
  readonly imageSrc?: string;
}
