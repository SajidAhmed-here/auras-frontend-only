export type Media = {
  id: number;
  url: string;
  alt: string;
  caption: string;
  width: number | null;
  height: number | null;
};

export type LinkButton = { label: string; href: string };

export type Seo = {
  title: string;
  description: string;
  image: Media | null;
  noindex: boolean;
};

export type Category = { name: string; slug: string; description?: string };

export type Card = {
  type: "service" | "project" | "product";
  id: number;
  title: string;
  slug: string;
  path: string;
  summary: string;
  image?: Media | null;
  icon?: Media | null;
  tagline?: string;
  is_concept?: boolean;
  categories?: Category[] | string[];
  platforms?: string[];
  status?: string;
  status_label?: string;
  client?: string;
  year?: number | null;
  technologies?: string[];
};

export type Faq = { id: number; question: string; answer: string };
export type TeamMember = {
  id: number;
  name: string;
  role: string;
  bio: string;
  photo: Media | null;
  profile_url: string;
};
export type Testimonial = { id: number; quote: string; author: string; title: string; company: string };

type SectionBase = {
  id: number;
  tone: "default" | "tinted" | "ink";
  eyebrow?: string;
  heading?: string;
  body?: string;
};

export type HeroSection = SectionBase & {
  kind: "hero";
  image: Media | null;
  primary: LinkButton | null;
  secondary: LinkButton | null;
  tags: string[];
};
export type RichTextSection = SectionBase & { kind: "rich_text" };
export type ImageTextSection = SectionBase & {
  kind: "image_text";
  image: Media | null;
  image_position: "left" | "right";
  primary: LinkButton | null;
};
export type FeatureGridSection = SectionBase & {
  kind: "feature_grid";
  items: { title: string; text: string; link: LinkButton | null }[];
};
export type GallerySection = SectionBase & {
  kind: "gallery";
  items: { image: Media; caption: string }[];
};
export type FaqSection = SectionBase & { kind: "faq"; entries: Faq[] };
export type FeaturedSection = SectionBase & {
  kind: "featured_services" | "featured_work" | "featured_products";
  primary: LinkButton | null;
  entries: Card[];
};
export type TeamSection = SectionBase & { kind: "team"; entries: TeamMember[] };
export type TestimonialsSection = SectionBase & { kind: "testimonials"; entries: Testimonial[] };
export type CtaSection = SectionBase & {
  kind: "cta";
  primary: LinkButton | null;
  secondary: LinkButton | null;
};

export type Section =
  | HeroSection
  | RichTextSection
  | ImageTextSection
  | FeatureGridSection
  | GallerySection
  | FaqSection
  | FeaturedSection
  | TeamSection
  | TestimonialsSection
  | CtaSection;

export type Page = {
  type: "page";
  id: number;
  title: string;
  slug: string;
  path: string;
  system_key: string | null;
  summary: string;
  seo: Seo;
  sections: Section[];
};

export type Service = {
  type: "service";
  id: number;
  title: string;
  slug: string;
  path: string;
  summary: string;
  image: Media | null;
  overview: string;
  approach: string;
  technologies: string[];
  capabilities: { title: string; text: string }[];
  faqs: Faq[];
  related_work: Card[];
  seo: Seo;
};

export type Project = {
  type: "project";
  id: number;
  title: string;
  slug: string;
  path: string;
  client: string;
  year: number | null;
  summary: string;
  is_concept: boolean;
  image: Media | null;
  categories: Category[];
  services: Card[];
  platforms: string[];
  problem: string;
  approach: string;
  outcome: string;
  deliverables: { title: string; text: string }[];
  gallery: { image: Media; caption: string }[];
  technologies: string[];
  live_url: string;
  testimonials: Testimonial[];
  more_work?: Card[];
  seo: Seo;
};

export type Product = {
  type: "product";
  id: number;
  title: string;
  slug: string;
  path: string;
  tagline: string;
  summary: string;
  status: string;
  status_label: string;
  is_concept: boolean;
  icon: Media | null;
  image: Media | null;
  categories: Category[];
  platforms: string[];
  description: string;
  features: { title: string; text: string }[];
  screenshots: { image: Media; caption: string }[];
  links: { kind: string; label: string; href: string }[];
  pricing_note: string;
  seo: Seo;
};

export type NavLink = { label: string; href: string; new_tab: boolean };

export type Site = {
  name: string;
  tagline: string;
  logo: Media | null;
  logo_mark: Media | null;
  favicon: Media | null;
  header_logo_style: "mark_and_name" | "full_logo" | "name_only";
  accent_color: string;
  contact: { email: string; phone: string; location: string };
  social: { platform: string; label: string; href: string }[];
  header_cta: LinkButton | null;
  footer: { blurb: string; note: string };
  cta: { heading: string; body: string; button: LinkButton | null } | null;
  seo: { title: string; description: string; image: Media | null };
  navigation: { header: NavLink[]; footer: NavLink[]; legal: NavLink[] };
  contact_form: {
    services: { slug: string; title: string; path: string }[];
    budgets: string[];
    success_message: string;
  };
};

export type CardList = { results: Card[]; categories?: Category[]; active_category?: string | null };

export type PreviewPayload =
  | { type: "page"; data: Page }
  | { type: "service"; data: Service }
  | { type: "project"; data: Project }
  | { type: "product"; data: Product };
