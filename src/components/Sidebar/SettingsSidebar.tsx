import { useState } from "react";
import instagramLogo from "../../assets/channels/instagram.svg";
import messengerLogo from "../../assets/channels/messenger.svg";
import whatsappLogo from "../../assets/channels/whatsapp.svg";
import { settingsSections } from "../../dashboard/settingsNav";
import { Icon } from "../Icon/Icon";
import "./Sidebar.css";

const logos: Record<string, string> = {
  whatsapp: whatsappLogo,
  instagram: instagramLogo,
  messenger: messengerLogo,
};

type SettingsSidebarProps = {
  overlay: boolean;
  open: boolean;
  activeId: string;
  onBack: () => void;
  onClose: () => void;
  onSelect: (id: string) => void;
};

export function SettingsSidebar({ overlay, open, activeId, onBack, onClose, onSelect }: SettingsSidebarProps) {
  const [query, setQuery] = useState("");
  const className = ["sidebar", overlay && open ? "sidebar--open" : ""].filter(Boolean).join(" ");
  const needle = query.trim().toLowerCase();

  return (
    <aside
      id="app-sidebar"
      className={className}
      inert={overlay && !open ? true : undefined}
      aria-hidden={overlay && !open ? true : undefined}
    >
      <div className="sidebar__header">
        <button className="sidebar__brand sidebar__back" type="button" onClick={onBack}>
          <Icon name="arrow-left" size={16} />
          <span className="sidebar__name">Settings</span>
        </button>
        {overlay ? (
          <button className="sidebar__icon-button" type="button" aria-label="Close menu" onClick={onClose}>
            <Icon name="close" size={16} />
          </button>
        ) : null}
      </div>

      <div className="sidebar__search">
        <Icon name="search" size={14} />
        <input
          value={query}
          placeholder="Search settings..."
          aria-label="Search settings"
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <nav className="sidebar__nav" aria-label="Settings">
        {settingsSections.map((section) => {
          const items = section.items.filter((item) => item.label.toLowerCase().includes(needle));
          if (items.length === 0) return null;
          return (
            <div key={section.id} className="sidebar__section">
              {section.label ? <div className="sidebar__divider" role="separator" /> : null}
              {section.label ? <p className="text-overline sidebar__label">{section.label}</p> : null}
              <ul>
                {items.map((item) => {
                  const active = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={active ? "nav-item nav-item--active" : "nav-item"}
                        aria-current={active ? "page" : undefined}
                        onClick={() => onSelect(item.id)}
                      >
                        {item.logo ? (
                          <img className="nav-item__logo" src={logos[item.logo]} alt="" />
                        ) : (
                          <Icon name={item.icon ?? "settings"} size={16} />
                        )}
                        <span>{item.label}</span>
                        {item.connected ? <span className="nav-item__dot" title="Connected" /> : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
