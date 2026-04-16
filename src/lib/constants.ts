// Shared navigation constants used across the application

export interface NavItem {
  name: string;
  href: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { name: "Platform", href: "/platform" },
  { name: "Research", href: "/research" },
  { name: "Writing", href: "/writing" },
  { name: "Solutions - OS", href: "/solutions/os" },
  { name: "Solutions - Chassis", href: "/solutions/chassis" },
  { name: "Careers", href: "/careers" },
];

export const MOBILE_NAV_ITEMS: NavItem[] = [
  { name: "Platform", href: "/platform" },
  { name: "Research", href: "/research" },
  { name: "Writing", href: "/writing" },
  { name: "About", href: "/about" },
  { name: "Careers", href: "/careers" },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { name: "About", href: "/about" },
  { name: "Careers", href: "/careers" },
  { name: "Press", href: "/press" },
  { name: "Contact", href: "/demo" },
];

export const FOOTER_PLATFORM_LINKS: NavItem[] = [
  { name: "Atlas OS", href: "/solutions/os" },
  { name: "Titan Chassis", href: "/solutions/chassis" },
  { name: "Documentation", href: "/documentation" },
  { name: "API Reference", href: "/api-reference" },
];
