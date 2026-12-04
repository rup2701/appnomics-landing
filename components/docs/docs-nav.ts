import {
  Archive,
  BadgeCheck,
  Bot,
  Briefcase,
  Building2,
  CreditCard,
  Hammer,
  Handshake,
  Mail,
  Paperclip,
  Palette,
  PenLine,
  ShoppingBag,
  Sparkles,
  Undo2,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

export type NavItem = { label: string; href: string; icon: LucideIcon; soon?: boolean };
export type NavSection = { title: string; items: NavItem[] };

/** The docs sidebar. Add a page by adding one line here, with a lucide-react icon. href is the page path without /docs (app/docs/builder is "/builder"); links are made from it in urls.ts. soon: true shows a Soon tag. */
export const DOCS_NAV: NavSection[] = [
  {
    title: "Get Started",
    items: [
      { label: "How the builder works", href: "/builder", icon: Hammer },
      { label: "Who it's for", href: "/who-its-for", icon: Users },
    ],
  },
  {
    title: "Scout",
    items: [
      { label: "Meet Scout", href: "/scout", icon: Bot },
      { label: "Attaching files", href: "/scout/attachments", icon: Paperclip },
      { label: "Writing good requests", href: "/scout/requests", icon: PenLine },
    ],
  },
  {
    title: "Use cases",
    items: [
      { label: "Waitlist site", href: "/recipes/waitlist-site", icon: Mail },
      { label: "Product showcase", href: "/recipes/product-showcase", icon: Sparkles },
      { label: "Restaurant site", href: "/recipes/restaurant-site", icon: UtensilsCrossed },
      { label: "Online store", href: "/recipes/online-store", icon: ShoppingBag },
      { label: "Company site", href: "/recipes/company-site", icon: Building2 },
      { label: "Consulting site", href: "/recipes/consulting-site", icon: Briefcase, soon: true },
      { label: "Creator app", href: "/recipes/creator-app", icon: Palette, soon: true },
    ],
  },
  {
    title: "Post-launch",
    items: [
      { label: "Your ready card", href: "/post-launch/ready-card", icon: BadgeCheck },
      { label: "Making changes", href: "/post-launch/changes", icon: Undo2 },
      { label: "Archive and restore", href: "/post-launch/archive", icon: Archive },
    ],
  },
  {
    title: "Plans",
    items: [
      { label: "Self-serve plans", href: "/plans/self-serve", icon: CreditCard },
      { label: "Engineering partner", href: "/plans/engineering-partner", icon: Handshake },
    ],
  },
];
