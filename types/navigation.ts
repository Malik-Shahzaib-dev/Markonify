// types/navigation.ts

export interface NavItem {
  name: string;
  href: string;
}

export interface NavigationData {
  navItems: NavItem[];
  dropdownItems: NavItem[];
}

export interface Plan {
  title: string;
  description: string[];
  links: string;
}

// types/plan.ts

export interface Plans {
  title: string;
  line1: string;
  line2: string;
  line3: string;
  line4: string;
  line5: string;
  line6: string;
  links: string;
}

export interface SocialItem {
  title: string;
  value: string;
  heading: string;
  description: string;
  image: string;
}

export interface Service {
  name: string;
}

export interface Blog {
  title: string;
  href: string;
}

export interface Social {
  name: string;
  icon?: string; // Icons are React components, so omit in JSON; keep name for reference
  href: string;
}
interface Stat {
  number: number;
  label: string;
}