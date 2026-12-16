import { BookText, MailPlus, type LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href?: string;
  dialog?: "contact";
  icon: LucideIcon;
  ariaLabel: string;
}

export const HEADER_NAV: NavItem[] = [
  {
    label: "Articles",
    href: "/blogs",
    icon: BookText,
    ariaLabel: "Read the articles",
  },
  {
    label: "Contact",
    dialog: "contact",
    icon: MailPlus,
    ariaLabel: "Contact me",
  },
];
