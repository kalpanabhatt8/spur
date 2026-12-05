import type { IconName } from "../components/Icon/Icon";

export type NavItem = {
  id: string;
  label: string;
  icon: IconName;
};

export type NavSection = {
  id: string;
  label?: string;
  items: NavItem[];
};

export const navSections: NavSection[] = [
  {
    id: "main",
    items: [
      { id: "home", label: "Home", icon: "home" },
      { id: "inbox", label: "Inbox", icon: "inbox" },
      { id: "analytics", label: "Analytics", icon: "analytics" },
    ],
  },
  {
    id: "engage",
    label: "Engage",
    items: [
      { id: "broadcasts", label: "Broadcasts", icon: "broadcasts" },
      { id: "templates", label: "Message templates", icon: "message-templates" },
    ],
  },
  {
    id: "automate",
    label: "Automate",
    items: [
      { id: "agents", label: "AI agents", icon: "ai-agents" },
      { id: "workflows", label: "Workflows", icon: "workflows" },
      { id: "comment-to-dm", label: "Comment to DM", icon: "comment-to-dm" },
    ],
  },
  {
    id: "audience",
    label: "Audience",
    items: [
      { id: "contacts", label: "Contacts", icon: "contact" },
      { id: "segments", label: "Segments & tags", icon: "segments" },
      { id: "orders", label: "Orders", icon: "orders" },
      { id: "payments", label: "Payments", icon: "payments" },
    ],
  },
];

export const allNavItems = navSections.flatMap((section) => section.items);

export function findNavItem(id: string) {
  return allNavItems.find((item) => item.id === id);
}
