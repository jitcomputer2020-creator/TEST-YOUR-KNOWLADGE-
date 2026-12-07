export type AssessmentCategory = 'interactive' | 'topic' | 'practice';

export type FilterTab = 'all' | AssessmentCategory;

export interface TestCardItem {
  id: string;
  title: string;
  description: string;
  category: AssessmentCategory;
  url: string;
  iconKey?: string;
}

export type GameIconKey =
  | 'bike'
  | 'car'
  | 'crosshair'
  | 'star-gamepad'
  | 'flag'
  | 'snake'
  | 'rocket'
  | 'gauge'
  | 'compass'
  | 'shield'
  | 'gamepad';

export interface GameCardItem {
  id: string;
  title: string;
  genre: string;
  url: string;
  iconKey: GameIconKey;
  customImageUrl?: string;
}

export type WebAppIconKey =
  | 'video-editor'
  | 'cartoon-studio'
  | 'marketing-studio'
  | 'bg-remover'
  | 'cyber-cafe'
  | 'code-studio'
  | 'design-canvas'
  | 'cloud-docs'
  | 'presentation'
  | 'utility-tools'
  | 'globe-app'
  | 'app-grid';

export interface WebAppCardItem {
  id: string;
  name: string;
  description: string;
  category: string;
  url: string;
  iconKey: WebAppIconKey;
  customImageUrl?: string;
  badgeTag?: string;
  ctaLabel?: string;
  isPermanent?: boolean;
}

export interface HeaderBranding {
  title: string;
  subtitle: string;
  logoUrl: string;
}

export interface PortalState {
  tests: TestCardItem[];
  games: GameCardItem[];
  webApps: WebAppCardItem[];
  branding: HeaderBranding;
}
