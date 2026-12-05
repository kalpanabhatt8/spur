import { Icon } from "../Icon/Icon";
import "./TrialBanner.css";

type TrialBannerProps = {
  onDismiss: () => void;
};

export function TrialBanner({ onDismiss }: TrialBannerProps) {
  return (
    <div className="trial-banner" role="region" aria-label="Trial notice">
      <p className="trial-banner__message">
        <span>Trial ends 18 Dec. Add a card to keep your AI agents and automations on</span>
        <button className="trial-banner__action sidebar__badge sidebar__badge--white" type="button">
          Add a card
        </button>
      </p>
      <button className="trial-banner__dismiss" type="button" onClick={onDismiss} aria-label="Dismiss trial notice">
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}
