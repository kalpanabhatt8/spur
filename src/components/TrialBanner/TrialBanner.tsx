import { Icon } from "../Icon/Icon";
import "./TrialBanner.css";

type TrialBannerProps = {
  onDismiss: () => void;
  onOpenBilling: () => void;
};

export function TrialBanner({ onDismiss, onOpenBilling }: TrialBannerProps) {
  return (
    <div className="trial-banner" role="region" aria-label="Trial notice">
      <button className="trial-banner__open" type="button" onClick={onOpenBilling}>
        <span className="trial-banner__message">
          <span>Trial ends 18 Dec. Add a card to keep your AI agents and automations on</span>
          <span className="trial-banner__action sidebar__badge sidebar__badge--white">Add a card</span>
        </span>
      </button>
      <button className="trial-banner__dismiss" type="button" onClick={onDismiss} aria-label="Dismiss trial notice">
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}
