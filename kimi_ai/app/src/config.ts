// =============================================================================
// Agentic AI Trading System Configuration
// =============================================================================
// All site content is configured here. Components render nothing when their
// primary config fields are empty strings or empty arrays.
// =============================================================================

// -----------------------------------------------------------------------------
// Site Config
// -----------------------------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  keywords: string;
  ogImage: string;
  canonical: string;
}

export const siteConfig: SiteConfig = {
  title: "Agentic AI Trading System | Human-in-the-Loop Intelligence",
  description: "Professional-grade multi-agent AI trading system with human approval, explainable decisions, and absolute safety guarantees. No silent automation, no undefined authority.",
  language: "en",
  keywords: "AI trading, algorithmic trading, multi-agent system, quantitative trading, risk management, human-in-the-loop",
  ogImage: "/images/hero-banner.jpg",
  canonical: "https://agentic-trading.system",
};

// -----------------------------------------------------------------------------
// Navigation Config
// -----------------------------------------------------------------------------
export interface NavDropdownItem {
  name: string;
  href: string;
}

export interface NavLink {
  name: string;
  href: string;
  icon: string;
  dropdown?: NavDropdownItem[];
}

export interface NavigationConfig {
  brandName: string;
  brandSubname: string;
  tagline: string;
  navLinks: NavLink[];
  ctaButtonText: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "AgenticTrade",
  brandSubname: "Intelligence",
  tagline: "Human-Governed AI Trading",
  navLinks: [
    { name: "Home", href: "#hero", icon: "Home" },
    { name: "Agents", href: "#agents", icon: "Grape" },
    { name: "Architecture", href: "#architecture", icon: "Users" },
    { name: "Documentation", href: "#docs", icon: "BookOpen" },
    { name: "Updates", href: "#updates", icon: "Newspaper" },
    { name: "Contact", href: "#contact", icon: "Mail" },
  ],
  ctaButtonText: "Get Started",
};

// -----------------------------------------------------------------------------
// Preloader Config
// -----------------------------------------------------------------------------
export interface PreloaderConfig {
  brandName: string;
  brandSubname: string;
  yearText: string;
}

export const preloaderConfig: PreloaderConfig = {
  brandName: "AgenticTrade",
  brandSubname: "Intelligence",
  yearText: "Est. 2024",
};

// -----------------------------------------------------------------------------
// Hero Config
// -----------------------------------------------------------------------------
export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

export interface HeroConfig {
  scriptText: string;
  mainTitle: string;
  ctaButtonText: string;
  ctaTarget: string;
  stats: HeroStat[];
  decorativeText: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  scriptText: "Professional-Grade Decision Intelligence",
  mainTitle: "Governed AI\nTrading System",
  ctaButtonText: "Explore the Architecture",
  ctaTarget: "#agents",
  stats: [
    { value: 6, suffix: "", label: "Core Agents" },
    { value: 100, suffix: "%", label: "Explainable" },
    { value: 0, suffix: "", label: "Silent Automation" },
  ],
  decorativeText: "HUMAN-IN-THE-LOOP",
  backgroundImage: "/images/hero-banner.jpg",
};

// -----------------------------------------------------------------------------
// Agent Showcase Config (adapted from Wine Showcase)
// -----------------------------------------------------------------------------
export interface Wine {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  image: string;
  filter: string;
  glowColor: string;
  description: string;
  tastingNotes: string;
  alcohol: string;
  temperature: string;
  aging: string;
}

export interface WineFeature {
  icon: string;
  title: string;
  description: string;
}

export interface WineQuote {
  text: string;
  attribution: string;
  prefix: string;
}

export interface WineShowcaseConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  wines: Wine[];
  features: WineFeature[];
  quote: WineQuote;
}

export const wineShowcaseConfig: WineShowcaseConfig = {
  scriptText: "Our Agents",
  subtitle: "MULTI-AGENT ARCHITECTURE",
  mainTitle: "Intelligent Agents\nWorking Together",
  wines: [
    {
      id: "master",
      name: "Master Agent",
      subtitle: "System Governor",
      year: "Core",
      image: "/images/agent-master.jpg",
      filter: "",
      glowColor: "bg-cyan-500/20",
      description: "The central orchestrator that wakes agents, aggregates intelligence, enforces risk rules, and presents exactly ONE unified action for human approval.",
      tastingNotes: "Aggregates signals from all domain agents, resolves conflicts, and manages the approval lifecycle. Only the Master Agent may write to the central state store.",
      alcohol: "Deterministic",
      temperature: "Real-time",
      aging: "Event-driven",
    },
    {
      id: "strategy",
      name: "Strategy Agent",
      subtitle: "Signal Generation",
      year: "Alpha",
      image: "/images/agent-strategy.jpg",
      filter: "brightness(1.15) sepia(0.2) hue-rotate(120deg) saturate(0.8)",
      glowColor: "bg-emerald-500/20",
      description: "Produces trade intents with confidence scores based on technical analysis, momentum indicators, and market patterns. Never executes—only advises.",
      tastingNotes: "Outputs structured proposals with confidence scores (0.0-1.0), conditions, and invalidation triggers. Time-driven on candle intervals.",
      alcohol: "Probabilistic",
      temperature: "Candle-based",
      aging: "Continuous",
    },
    {
      id: "risk",
      name: "Risk Engine",
      subtitle: "Absolute Veto",
      year: "Shield",
      image: "/images/agent-risk.jpg",
      filter: "brightness(1.1) sepia(0.3) hue-rotate(-10deg) saturate(0.9)",
      glowColor: "bg-amber-500/20",
      description: "Pure rule-based engine with absolute veto power. No ML, no learning—just deterministic safety checks that read state and output ALLOW or DENY.",
      tastingNotes: "Validates position limits, capital allocation, market hours, and kill switch status. Stateless and fully auditable.",
      alcohol: "Deterministic",
      temperature: "Instant",
      aging: "Per-check",
    },
    {
      id: "execution",
      name: "Execution Agent",
      subtitle: "Order Management",
      year: "Fast",
      image: "/images/agent-execution.jpg",
      filter: "brightness(1.2) sepia(0.1) hue-rotate(180deg) saturate(1.2)",
      glowColor: "bg-blue-500/20",
      description: "Mechanical order placement with deterministic retry logic. Handles partial fills, broker adapters, and idempotent execution. No intelligence allowed.",
      tastingNotes: "Places orders, handles rejections, retries with backoff, and confirms fills. Event-driven execution with full traceability.",
      alcohol: "Mechanical",
      temperature: "Sub-second",
      aging: "Per-order",
    },
    {
      id: "learning",
      name: "Learning Agent",
      subtitle: "Performance Tracking",
      year: "Evolve",
      image: "/images/agent-learning.jpg",
      filter: "brightness(1.1) sepia(0.2) hue-rotate(240deg) saturate(0.8)",
      glowColor: "bg-purple-500/20",
      description: "Tracks outcomes, adjusts strategy weighting, and proposes improvements. Never applies changes—only generates proposals awaiting human approval.",
      tastingNotes: "Monitors win rates, Sharpe ratios, and drawdowns. Proposes strategy parameter changes with backtested evidence.",
      alcohol: "Adaptive",
      temperature: "Post-trade",
      aging: "Cumulative",
    },
  ],
  features: [
    {
      icon: "Wine",
      title: "Single Authority",
      description: "Only the Master Agent decides. Clear chain of command with no conflicting signals.",
    },
    {
      icon: "Thermometer",
      title: "Human Gate",
      description: "Every entry requires explicit user approval. Silence equals rejection—no exceptions.",
    },
    {
      icon: "Clock",
      title: "Machine Exit",
      description: "Stop-loss and take-profit enforced autonomously. Speed over interaction on exits.",
    },
    {
      icon: "Sparkles",
      title: "Full Audit",
      description: "Every decision logged to the Event Log. Rebuildable source of truth for compliance.",
    },
  ],
  quote: {
    text: "The system is a decision engine, not a prediction engine. It exists to detect time-sensitive, market-valid actions and execute only after explicit approval.",
    attribution: "Architecture Specification",
    prefix: "Core Principle",
  },
};

// -----------------------------------------------------------------------------
// Architecture Carousel Config (adapted from Winery Carousel)
// -----------------------------------------------------------------------------
export interface CarouselSlide {
  image: string;
  title: string;
  subtitle: string;
  area: string;
  unit: string;
  description: string;
}

export interface WineryCarouselConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  locationTag: string;
  slides: CarouselSlide[];
}

export const wineryCarouselConfig: WineryCarouselConfig = {
  scriptText: "System Blueprint",
  subtitle: "TECHNICAL ARCHITECTURE",
  mainTitle: "Control & Execution\nPlanes",
  locationTag: "Cloud-Native Infrastructure",
  slides: [
    {
      image: "/images/architecture-control.jpg",
      title: "Control Plane",
      subtitle: "Decision Layer",
      area: "Master",
      unit: "Agent",
      description: "Houses the Master Agent, Risk Engine, and Central State Store. This layer makes all decisions, enforces safety rules, and manages the approval lifecycle. Separated from execution for absolute security.",
    },
    {
      image: "/images/architecture-execution.jpg",
      title: "Execution Plane",
      subtitle: "Action Layer",
      area: "Broker",
      unit: "Adapter",
      description: "Handles all market interactions—order placement, fill tracking, and position monitoring. No intelligence here—just mechanical, deterministic execution of approved actions.",
    },
    {
      image: "/images/architecture-state.jpg",
      title: "State Management",
      subtitle: "Truth Layer",
      area: "Event",
      unit: "Log",
      description: "Central State Store (Notebook) holds current balances, positions, and active actions. Event Log (CCTV) provides append-only audit trail. State can be fully rebuilt from events.",
    },
  ],
};

// -----------------------------------------------------------------------------
// Documentation Config (adapted from Museum)
// -----------------------------------------------------------------------------
export interface TimelineEvent {
  year: string;
  event: string;
}

export interface MuseumTabContent {
  title: string;
  description: string;
  highlight: string;
}

export interface MuseumTab {
  id: string;
  name: string;
  icon: string;
  image: string;
  content: MuseumTabContent;
}

export interface MuseumQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface MuseumConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  timeline: TimelineEvent[];
  tabs: MuseumTab[];
  openingHours: string;
  openingHoursLabel: string;
  ctaButtonText: string;
  yearBadge: string;
  yearBadgeLabel: string;
  quote: MuseumQuote;
  founderPhotoAlt: string;
  founderPhoto: string;
}

export const museumConfig: MuseumConfig = {
  scriptText: "Documentation",
  subtitle: "SYSTEM SPECIFICATION",
  mainTitle: "Architecture\nReference",
  introText: "Complete technical documentation for developers implementing the Agentic AI Trading System. Build from safety outward, not intelligence inward.",
  timeline: [
    { year: "Week 1", event: "Foundation: State store, event log, Master Agent skeleton" },
    { year: "Week 2", event: "Safety: Risk rules, kill switch, market hours enforcement" },
    { year: "Week 3", event: "Execution: Broker API, order lifecycle, monitoring" },
    { year: "Week 4", event: "Approval UI: Action proposal, timer, revalidation" },
    { year: "Week 5", event: "Intelligence: First strategy, confidence scoring" },
    { year: "Week 6", event: "Learning: Performance tracking, weight updates" },
  ],
  tabs: [
    {
      id: "principles",
      name: "Core Principles",
      icon: "History",
      image: "/images/approval-interface.jpg",
      content: {
        title: "Non-Negotiable Design Rules",
        description: "Single Authority: Only one component decides. Human Gate on Entry: Silence = rejection. Machine Control on Exit: Speed over interaction. Market-Driven Validity: No stale actions. Deterministic Safety: Probabilistic intelligence.",
        highlight: "Explainability First: Every decision is auditable.",
      },
    },
    {
      id: "contracts",
      name: "Agent Contracts",
      icon: "BookOpen",
      image: "/images/team-photo.jpg",
      content: {
        title: "Strict Agent Interface",
        description: "Every agent returns: proposal (BUY/SELL/HOLD), confidence (0.0-1.0), conditions (why), invalidates_if (market changes), latency_budget_ms (200ms max).",
        highlight: "Forbidden: Market prediction, direct execution, risk mutation.",
      },
    },
    {
      id: "failure",
      name: "Failure Modes",
      icon: "Award",
      image: "/images/agent-risk.jpg",
      content: {
        title: "Stress Test Matrix",
        description: "Market API down → Pause, explain, ask. Broker timeout → Halt entries, allow exits. Master Agent crash → System stops safely. User non-response → Action expires. Conflicting signals → HOLD.",
        highlight: "Flash crash → immediate exit. Partial fills → reconcile via state.",
      },
    },
  ],
  openingHours: "Python + PostgreSQL + Redis",
  openingHoursLabel: "Recommended Stack",
  ctaButtonText: "View Full Specification",
  yearBadge: "6",
  yearBadgeLabel: "Week Build",
  quote: {
    prefix: "Implementation Note",
    text: "At this point, all architectural decisions are closed, all risks are known, and all safety boundaries are explicit. What remains is disciplined engineering, not design.",
    attribution: "Architecture Specification",
  },
  founderPhotoAlt: "System Architecture Diagram",
  founderPhoto: "/images/architecture-control.jpg",
};

// -----------------------------------------------------------------------------
// News & Updates Config
// -----------------------------------------------------------------------------
export interface NewsArticle {
  id: number;
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface StoryQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface StoryTimelineItem {
  value: string;
  label: string;
}

export interface NewsConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  viewAllText: string;
  readMoreText: string;
  articles: NewsArticle[];
  testimonialsScriptText: string;
  testimonialsSubtitle: string;
  testimonialsMainTitle: string;
  testimonials: Testimonial[];
  storyScriptText: string;
  storySubtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  storyTimeline: StoryTimelineItem[];
  storyQuote: StoryQuote;
  storyImage: string;
  storyImageCaption: string;
}

export const newsConfig: NewsConfig = {
  scriptText: "Latest Updates",
  subtitle: "SYSTEM NEWS",
  mainTitle: "Development\nProgress",
  viewAllText: "View all updates",
  readMoreText: "Read more",
  articles: [
    {
      id: 1,
      image: "/images/news-update.jpg",
      title: "Architecture Specification Finalized",
      excerpt: "Complete system design with closed architectural decisions, known risks, and explicit safety boundaries.",
      date: "February 2024",
      category: "Milestone",
    },
    {
      id: 2,
      image: "/images/agent-master.jpg",
      title: "Master Agent Design Complete",
      excerpt: "Central orchestrator specification with deterministic decision-making and full audit capabilities.",
      date: "January 2024",
      category: "Component",
    },
    {
      id: 3,
      image: "/images/approval-interface.jpg",
      title: "Human Approval Flow Defined",
      excerpt: "Time-critical approval UI with market revalidation and silence-equals-rejection semantics.",
      date: "January 2024",
      category: "UX",
    },
    {
      id: 4,
      image: "/images/architecture-state.jpg",
      title: "State & Event Model Specified",
      excerpt: "Central State Store and append-only Event Log design for rebuildable truth.",
      date: "December 2023",
      category: "Infrastructure",
    },
  ],
  testimonialsScriptText: "Testimonials",
  testimonialsSubtitle: "EXPERT REVIEWS",
  testimonialsMainTitle: "What Engineers\nSay",
  testimonials: [
    {
      name: "Sarah Chen",
      role: "Quantitative Developer",
      text: "The clearest AI trading architecture I've seen. The separation of control and execution planes is exactly how these systems should be built.",
      rating: 5,
    },
    {
      name: "Marcus Webb",
      role: "Risk Manager",
      text: "Finally, a system that puts safety first. The absolute veto power of the Risk Engine and human gate on entry gives me confidence.",
      rating: 5,
    },
    {
      name: "Elena Rodriguez",
      role: "Systems Architect",
      text: "The event-sourced state model is brilliant. Being able to rebuild state from the Event Log is essential for production trading systems.",
      rating: 5,
    },
  ],
  storyScriptText: "Our Story",
  storySubtitle: "SYSTEM ORIGIN",
  storyTitle: "Built for\nSafety First",
  storyParagraphs: [
    "The Agentic AI Trading System was designed from the ground up with a simple principle: build from safety outward, not intelligence inward. In a world of black-box trading algorithms, we chose transparency.",
    "Every decision is explainable. Every action is auditable. Every entry requires human approval. The system exists to assist human judgment, not replace it.",
  ],
  storyTimeline: [
    { value: "6", label: "Core Agents" },
    { value: "∞", label: "Auditability" },
    { value: "0", label: "Silent Automation" },
  ],
  storyQuote: {
    prefix: "Our Promise",
    text: "No silent automation. No undefined authority. No stale actions.",
    attribution: "System Guarantee",
  },
  storyImage: "/images/team-photo.jpg",
  storyImageCaption: "The architecture team behind the Agentic AI Trading System",
};

// -----------------------------------------------------------------------------
// Contact Form Config
// -----------------------------------------------------------------------------
export interface ContactInfoItem {
  icon: string;
  label: string;
  value: string;
  subtext: string;
}

export interface ContactFormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  visitDateLabel: string;
  visitorsLabel: string;
  visitorsOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  submittingText: string;
  successMessage: string;
  errorMessage: string;
}

export interface ContactFormConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  contactInfoTitle: string;
  contactInfo: ContactInfoItem[];
  form: ContactFormFields;
  privacyNotice: string;
  formEndpoint: string;
}

export const contactFormConfig: ContactFormConfig = {
  scriptText: "Get Started",
  subtitle: "IMPLEMENTATION INQUIRY",
  mainTitle: "Start Building\nToday",
  introText: "Ready to implement the Agentic AI Trading System? Get in touch for implementation guidance, technical consultation, or partnership opportunities.",
  contactInfoTitle: "Contact Information",
  contactInfo: [
    {
      icon: "MapPin",
      label: "Repository",
      value: "github.com/agentic-trade",
      subtext: "Open source implementation",
    },
    {
      icon: "Phone",
      label: "Technical Support",
      value: "+1 (555) 014-2377",
      subtext: "Mon-Fri, 9AM-6PM EST",
    },
    {
      icon: "Mail",
      label: "Email",
      value: "dev@agentic-trade.system",
      subtext: "Implementation questions",
    },
    {
      icon: "Clock",
      label: "Documentation",
      value: "docs.agentic-trade.system",
      subtext: "Full API reference",
    },
  ],
  form: {
    nameLabel: "Name",
    namePlaceholder: "Your full name",
    emailLabel: "Email",
    emailPlaceholder: "your@email.com",
    phoneLabel: "Organization",
    phonePlaceholder: "Company or institution",
    visitDateLabel: "Preferred consultation date",
    visitorsLabel: "Team size",
    visitorsOptions: ["1-2", "3-5", "6-10", "10-20", "20+"],
    messageLabel: "Message",
    messagePlaceholder: "Tell us about your implementation timeline and requirements...",
    submitText: "Send Inquiry",
    submittingText: "Sending...",
    successMessage: "Thank you! We'll be in touch within 24 hours.",
    errorMessage: "Something went wrong. Please try again or email us directly.",
  },
  privacyNotice: "Your information will only be used to respond to your inquiry. We never share data with third parties.",
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
};

// -----------------------------------------------------------------------------
// Footer Config
// -----------------------------------------------------------------------------
export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterContactItem {
  icon: string;
  text: string;
}

export interface FooterConfig {
  brandName: string;
  tagline: string;
  description: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactItems: FooterContactItem[];
  newsletterLabel: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  newsletterErrorText: string;
  newsletterEndpoint: string;
  copyrightText: string;
  legalLinks: string[];
  icpText: string;
  backToTopText: string;
  ageVerificationText: string;
}

export const footerConfig: FooterConfig = {
  brandName: "AgenticTrade",
  tagline: "Intelligence",
  description: "Professional-grade multi-agent AI trading system with human-in-the-loop governance, explainable decisions, and absolute safety guarantees.",
  socialLinks: [
    { icon: "Github", label: "GitHub", href: "https://github.com/agentic-trade" },
    { icon: "Twitter", label: "Twitter", href: "https://twitter.com/agentictrade" },
    { icon: "Linkedin", label: "LinkedIn", href: "https://linkedin.com/company/agentic-trade" },
  ],
  linkGroups: [
    {
      title: "Documentation",
      links: [
        { name: "Architecture Spec", href: "#docs" },
        { name: "API Reference", href: "#" },
        { name: "Agent Contracts", href: "#" },
        { name: "Failure Matrix", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Implementation Guide", href: "#" },
        { name: "Week-by-Week Plan", href: "#" },
        { name: "GitHub Repository", href: "#" },
        { name: "Community Forum", href: "#" },
      ],
    },
  ],
  contactItems: [
    { icon: "Mail", text: "dev@agentic-trade.system" },
    { icon: "MapPin", text: "Open Source - Global Community" },
  ],
  newsletterLabel: "Subscribe to architecture updates",
  newsletterPlaceholder: "your@email.com",
  newsletterButtonText: "Subscribe",
  newsletterSuccessText: "Thanks for subscribing!",
  newsletterErrorText: "Subscription failed. Please try again.",
  newsletterEndpoint: "https://formspree.io/f/YOUR_NEWSLETTER_ID",
  copyrightText: "© 2024 AgenticTrade Intelligence. All rights reserved.",
  legalLinks: ["Privacy Policy", "Terms of Use", "License"],
  icpText: "",
  backToTopText: "Back to top",
  ageVerificationText: "This system is intended for professional developers and quantitative traders.",
};

// -----------------------------------------------------------------------------
// Scroll To Top Config
// -----------------------------------------------------------------------------
export interface ScrollToTopConfig {
  ariaLabel: string;
}

export const scrollToTopConfig: ScrollToTopConfig = {
  ariaLabel: "Back to top",
};
