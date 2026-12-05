import { Icon } from "../Icon/Icon";
import { navSections } from "../../dashboard/nav";
import "./Sidebar.css";

type SidebarProps = {
  collapsed: boolean;
  activeId: string;
  onToggle: () => void;
  onSelect: (id: string) => void;
};

export function Sidebar({ collapsed, activeId, onToggle, onSelect }: SidebarProps) {
  return (
    <aside className={collapsed ? "sidebar sidebar--collapsed" : "sidebar"}>
      <div className="sidebar__header">
        <button
          className="sidebar__brand"
          type="button"
          aria-label={collapsed ? "Expand sidebar" : undefined}
          tabIndex={collapsed ? 0 : -1}
          onClick={collapsed ? onToggle : undefined}
        >
          <Icon name="spur" size={20} />
          <span className="sidebar__name">Spur</span>
        </button>
        <button
          className="sidebar__icon-button sidebar__collapse"
          type="button"
          aria-label="Collapse sidebar"
          tabIndex={collapsed ? -1 : 0}
          onClick={onToggle}
        >
          <Icon name="sidebar" size={16} />
        </button>
      </div>

      <nav className="sidebar__nav" aria-label="Primary">
        {navSections.map((section) => (
            <div key={section.id} className="sidebar__section">
              {section.label ? <div className="sidebar__divider" role="separator" /> : null}
              {section.label ? <p className="text-overline sidebar__label">{section.label}</p> : null}
              <ul>
                {section.items.map((item) => {
                  const active = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={active ? "nav-item nav-item--active" : "nav-item"}
                        aria-current={active ? "page" : undefined}
                        title={collapsed ? item.label : undefined}
                        onClick={() => onSelect(item.id)}
                      >
                        <Icon name={item.icon} size={16} />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
        ))}
      </nav>

      <div className="sidebar__footer">
        <button type="button" className="nav-item" title={collapsed ? "Switch to legacy" : undefined}>
          <Icon name="switch" size={16} />
          <span>Switch to legacy</span>
        </button>
        <button
          type="button"
          className={activeId === "settings" ? "nav-item nav-item--active" : "nav-item"}
          aria-current={activeId === "settings" ? "page" : undefined}
          title={collapsed ? "Settings" : undefined}
          onClick={() => onSelect("settings")}
        >
          <Icon name="settings" size={16} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
