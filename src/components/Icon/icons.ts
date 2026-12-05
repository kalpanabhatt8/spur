import aiAgents from "../../../icons/ai-agents.svg?raw";
import analytics from "../../../icons/analytics.svg?raw";
import broadcasts from "../../../icons/broadcasts.svg?raw";
import check from "../../../icons/check.svg?raw";
import chevronDown from "../../../icons/chevron-down.svg?raw";
import close from "../../../icons/close.svg?raw";
import commentToDm from "../../../icons/comment-to-dm.svg?raw";
import contact from "../../../icons/contact.svg?raw";
import feedback from "../../../icons/feedback.svg?raw";
import home from "../../../icons/home.svg?raw";
import info from "../../../icons/info.svg?raw";
import inbox from "../../../icons/inbox.svg?raw";
import logout from "../../../icons/logout.svg?raw";
import mail from "../../../icons/mail.svg?raw";
import messageCircle from "../../../icons/message-circle.svg?raw";
import messageTemplates from "../../../icons/msg-template.svg?raw";
import orders from "../../../icons/orders.svg?raw";
import payments from "../../../icons/payments.svg?raw";
import search from "../../../icons/search.svg?raw";
import segments from "../../../icons/segment&tag.svg?raw";
import settings from "../../../icons/settings.svg?raw";
import sidebar from "../../../icons/sidebar.svg?raw";
import spur from "../../../icons/spur-logo.svg?raw";
import sun from "../../../icons/sun.svg?raw";
import sidekick from "../../../icons/sidekick.svg?raw";
import switchIcon from "../../../icons/switch.svg?raw";
import workflows from "../../../icons/workflows.svg?raw";

export const icons = {
  "ai-agents": aiAgents,
  analytics,
  broadcasts,
  check,
  "chevron-down": chevronDown,
  close,
  "comment-to-dm": commentToDm,
  contact,
  feedback,
  home,
  info,
  inbox,
  logout,
  mail,
  "message-circle": messageCircle,
  "message-templates": messageTemplates,
  orders,
  payments,
  search,
  segments,
  settings,
  sidebar,
  spur,
  sun,
  sidekick,
  switch: switchIcon,
  workflows,
} as const;

export type IconName = keyof typeof icons;
