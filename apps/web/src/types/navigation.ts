export type NavigationItem = {
  label: string;
  href: string;
  description?: string;
  disabled?: boolean;
};

export type NavigationSection = {
  label: string;
  items: NavigationItem[];
};