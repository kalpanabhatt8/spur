import type { IconName } from "../components/Icon/Icon";

export type SettingsItem = {
  id: string;
  label: string;
  icon?: IconName;
  logo?: string;
  connected?: boolean;
};

export type SettingsSection = {
  id: string;
  label?: string;
  items: SettingsItem[];
};

export const settingsSections: SettingsSection[] = [
  {
    id: "account",
    items: [
      { id: "general", label: "General", icon: "settings" },
      { id: "revenue", label: "Revenue attribution", icon: "chart" },
      { id: "fields", label: "Custom fields", icon: "sliders" },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    items: [
      { id: "overview", label: "Overview", icon: "analytics" },
      { id: "subscription", label: "Subscription", icon: "card" },
      { id: "wallet", label: "WhatsApp wallet", icon: "wallet" },
      { id: "credits", label: "AI credits", icon: "sidekick" },
      { id: "invoices", label: "Invoices", icon: "file" },
    ],
  },
  {
    id: "channels",
    label: "Channels",
    items: [
      { id: "whatsapp", label: "WhatsApp", logo: "whatsapp" },
      { id: "instagram", label: "Instagram", logo: "instagram", connected: true },
      { id: "facebook", label: "Facebook", logo: "messenger" },
      { id: "live-chat", label: "Live chat", icon: "message-circle", connected: true },
      { id: "email", label: "Email", icon: "mail" },
    ],
  },
  {
    id: "team",
    label: "Team",
    items: [
      { id: "users", label: "Users", icon: "users" },
      { id: "hours", label: "Working hours", icon: "clock" },
    ],
  },
  {
    id: "system",
    items: [{ id: "notifications", label: "Notifications", icon: "bell" }],
  },
];

export function findSettingsItem(id: string) {
  return settingsSections.flatMap((section) => section.items).find((item) => item.id === id);
}
