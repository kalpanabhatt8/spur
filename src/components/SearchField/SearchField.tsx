import { Icon } from "../Icon/Icon";
import "./SearchField.css";

type SearchFieldProps = {
  onOpen: () => void;
};

export function SearchField({ onOpen }: SearchFieldProps) {
  return (
    <button className="search-field" type="button" onClick={onOpen}>
      <Icon name="search" size={14} />
      <span className="search-field__label">Search...</span>
      <kbd className="search-field__key">⌘K</kbd>
    </button>
  );
}
