import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Icon } from "../Icon/Icon";
import { navSections, type NavItem, type NavSection } from "../../dashboard/nav";
import "./SearchDialog.css";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
};

const pages: NavSection[] = navSections.map((section) => ({
  ...section,
  label: section.label ?? "Main",
}));

function visibleSections(query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return pages;

  return pages
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => item.label.toLowerCase().includes(needle)),
    }))
    .filter((section) => section.items.length > 0);
}

export function SearchDialog({ open, onClose, onSelect }: SearchDialogProps) {
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const sections = useMemo(() => visibleSections(query), [query]);
  const items = useMemo(() => sections.flatMap((section) => section.items), [sections]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, Math.max(items.length - 1, 0)));
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
        return;
      }
      if (event.key === "Enter" && items[activeIndex]) {
        event.preventDefault();
        onSelect(items[activeIndex].id);
        onClose();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items, activeIndex, onClose, onSelect]);

  if (!open) return null;

  let cursor = 0;

  return (
    <div className="search-dialog" onMouseDown={onClose}>
      <div
        className="search-dialog__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="search-dialog__query">
          <Icon name="search" size={16} />
          <input
            ref={inputRef}
            id={titleId}
            value={query}
            placeholder="Search pages..."
            onChange={(event) => setQuery(event.target.value)}
          />
          <kbd className="search-dialog__key">⌘K</kbd>
        </div>

        <div className="search-dialog__body">
          {items.length === 0 ? (
            <div className="search-dialog__empty">
              <span className="search-dialog__empty-icon">
                <Icon name="search" size={16} />
              </span>
              <p>No matching pages</p>
            </div>
          ) : (
            sections.map((section) => (
              <section key={section.id} className="search-dialog__group">
                <p className="search-dialog__label">{section.label}</p>
                <ul>
                  {section.items.map((item) => {
                    const index = cursor;
                    cursor += 1;
                    return (
                      <li key={item.id}>
                        <PageRow
                          item={item}
                          active={index === activeIndex}
                          onHover={() => setActiveIndex(index)}
                          onChoose={() => {
                            onSelect(item.id);
                            onClose();
                          }}
                        />
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))
          )}
        </div>

        <footer className="search-dialog__footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd>
            to navigate
          </span>
          <span>
            <kbd>↵</kbd>
            to select
          </span>
          <span>
            <kbd>Esc</kbd>
            to close
          </span>
        </footer>
      </div>
    </div>
  );
}

function PageRow({
  item,
  active,
  onHover,
  onChoose,
}: {
  item: NavItem;
  active: boolean;
  onHover: () => void;
  onChoose: () => void;
}) {
  return (
    <button
      type="button"
      className={active ? "search-dialog__item search-dialog__item--active" : "search-dialog__item"}
      onMouseEnter={onHover}
      onClick={onChoose}
    >
      <Icon name={item.icon} size={16} />
      <span>{item.label}</span>
    </button>
  );
}
