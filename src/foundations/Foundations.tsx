import { Button } from "../components/Button/Button";
import { Icon, type IconName } from "../components/Icon/Icon";
import "./Foundations.css";

const blue = [
  ["50", "#edf6ff"],
  ["100", "#d6e9ff"],
  ["200", "#b5d9ff"],
  ["300", "#83c2ff"],
  ["400", "#48a1ff"],
  ["500", "#1e7cff"],
  ["600", "#065eff"],
  ["700", "#0048ef"],
  ["800", "#083cc5"],
  ["900", "#0d379b"],
  ["950", "#0e235d"],
] as const;

const neutral = [
  ["50", "#f9fafb"],
  ["100", "#f4f4f5"],
  ["200", "#e6e7ea"],
  ["300", "#d3d5d9"],
  ["400", "#a0a3ab"],
  ["500", "#6f727c"],
  ["600", "#50555e"],
  ["700", "#414651"],
  ["800", "#242932"],
  ["900", "#161922"],
  ["950", "#06080f"],
] as const;

const semantic = [
  ["Background", "var(--color-bg)", "#ffffff", "Page"],
  ["Subtle", "var(--color-bg-subtle)", "#f9fafb", "Quiet surfaces"],
  ["Sidebar", "var(--color-bg-sidebar)", "#fafafa", "Sidebar background"],
  ["Muted", "var(--color-bg-muted)", "#f4f4f5", "Secondary button, hover"],
  ["Brand", "var(--color-bg-brand)", "#0048ef", "Primary button"],
  ["Brand subtle", "var(--color-bg-brand-subtle)", "#edf6ff", "Active step"],
  ["Text", "var(--color-text)", "#161922", "Headings"],
  ["Secondary text", "var(--color-text-secondary)", "#50555e", "Descriptions"],
  ["Tertiary text", "var(--color-text-tertiary)", "#6f727c", "Overlines"],
  ["Disabled text", "var(--color-text-disabled)", "#a0a3ab", "Disabled controls"],
  ["Border", "var(--color-border)", "#e6e7ea", "Cards, inputs"],
] as const;

const roles = [
  ["H1", "text-h1", "Welcome, Kalpana", "24 / Bold / 32", "Page title"],
  ["H2", "text-h2", "Get your AI agent answering customers", "20 / Semibold / 28", "Section title"],
  ["H3", "text-h3", "Train your agent on your business", "16 / Semibold / 24", "Subsection"],
  ["H4", "text-h4", "Create your agent", "14 / Semibold / 20", "Card title"],
  ["Body", "text-body", "Start with one. Add more later.", "14 / Regular / 20", "Default UI copy"],
  ["Body large", "text-body-lg", "Here’s how Unfold is doing on day 1 of your trial.", "16 / Regular / 24", "Longer reading text"],
  ["Label", "text-label", "Connect channel", "12 / Medium / 16", "Buttons, badges"],
  ["Caption", "text-caption", "14 days left", "12 / Regular / 16", "Supporting meta"],
  ["Overline", "text-overline", "Automate", "10 / Semibold / 14", "Sidebar group label"],
] as const;

const sizes = [
  ["2xs", "10"],
  ["xs", "12"],
  ["sm", "14"],
  ["md", "16"],
  ["lg", "20"],
  ["xl", "24"],
] as const;

const weights = [
  ["Regular", 400],
  ["Medium", 500],
  ["Semibold", 600],
  ["Bold", 700],
] as const;

const iconNames: IconName[] = [
  "spur",
  "home",
  "inbox",
  "analytics",
  "broadcasts",
  "message-templates",
  "ai-agents",
  "workflows",
  "comment-to-dm",
  "contact",
  "segments",
  "orders",
  "payments",
  "switch",
  "settings",
  "search",
  "sidebar",
  "sidekick",
  "feedback",
  "chevron-down",
  "close",
];

function needsDarkText(step: string) {
  return Number(step) <= 300;
}

type FoundationsProps = {
  onBack?: () => void;
};

export function Foundations({ onBack }: FoundationsProps) {
  return (
    <main className="foundations">
      <header className="foundations__intro">
        <div className="foundations__toolbar">
          <p className="text-overline">Spur</p>
          {onBack ? (
            <Button variant="ghost" onClick={onBack}>
              Back to dashboard
            </Button>
          ) : null}
        </div>
        <h1>Foundations</h1>
        <p className="text-body foundations__lede">
          Color, type, and the first component. Blue 700 and Neutral 700 are the base steps.
          Geist is loaded at Regular, Medium, Semibold, and Bold.
        </p>
      </header>

      <section className="foundations__section">
        <h2>Color</h2>
        <h3 className="foundations__ramp-title">Blue</h3>
        <div className="swatches">
          {blue.map(([step, hex]) => (
            <div key={step} className="swatch">
              {step === "700" ? <span className="swatch__base">Base</span> : <span className="swatch__spacer" />}
              <div
                className="swatch__chip"
                style={{
                  background: hex,
                  color: needsDarkText(step) ? "var(--neutral-900)" : "var(--neutral-0)",
                }}
              >
                <span className="text-label">{step}</span>
                <span className="swatch__hex">{hex}</span>
              </div>
            </div>
          ))}
        </div>

        <h3 className="foundations__ramp-title">Neutral</h3>
        <div className="swatches">
          {neutral.map(([step, hex]) => (
            <div key={step} className="swatch">
              {step === "700" ? <span className="swatch__base">Base</span> : <span className="swatch__spacer" />}
              <div
                className="swatch__chip"
                style={{
                  background: hex,
                  color: Number(step) <= 400 ? "var(--neutral-900)" : "var(--neutral-0)",
                  border: step === "50" ? "0.0625rem solid var(--color-border)" : undefined,
                }}
              >
                <span className="text-label">{step}</span>
                <span className="swatch__hex">{hex}</span>
              </div>
            </div>
          ))}
        </div>

        <h3 className="foundations__ramp-title">Semantic</h3>
        <div className="semantic">
          {semantic.map(([name, fill, hex, use]) => (
            <div key={name} className="semantic__row">
              <span className="semantic__chip" style={{ background: fill }} />
              <span className="text-h4">{name}</span>
              <span className="text-caption">{hex}</span>
              <span className="text-caption">{use}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="foundations__section">
        <h2>Type</h2>
        <p className="text-caption foundations__note">
          Sizes are the primitives. Roles below are what the interface uses.
        </p>
        <div className="type-grid">
          {sizes.map(([name, px]) => (
            <div key={name} className="type-grid__row">
              <span className="text-caption type-grid__name">
                {name}
                <span>{px}</span>
              </span>
              {weights.map(([weight, value]) => (
                <span key={weight} style={{ fontSize: `${Number(px) / 16}rem`, fontWeight: value, lineHeight: 1.3 }}>
                  {weight}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="roles">
          {roles.map(([role, className, sample, spec, use]) => (
            <div key={role} className="roles__row">
              <div className="roles__meta">
                <span className="text-h4">{role}</span>
                <span className="text-caption">{spec}</span>
                <span className="text-caption">{use}</span>
              </div>
              <p className={className}>{sample}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="foundations__section">
        <h2>Button</h2>
        <p className="text-caption foundations__note">
          Primary fill is Blue 700. The stroke runs top to bottom, Blue 500 at 0% and Blue 800 at 95%.
          Secondary is Connect channel. Disabled is Enable AI replies.
        </p>
        <div className="button-row">
          <Button>Start</Button>
          <Button variant="secondary" icon="chevron-down" iconPosition="end">
            Connect channel
          </Button>
          <Button disabled>Enable AI replies</Button>
        </div>
        <div className="button-row">
          <Button size="md">Start</Button>
          <Button size="md" variant="secondary">
            Connect channel
          </Button>
          <Button size="md" variant="ghost" icon="settings">
            Settings
          </Button>
          <Button size="md" variant="primary" disabled>
            Enable AI replies
          </Button>
        </div>
      </section>

      <section className="foundations__section">
        <h2>Icons</h2>
        <div className="icon-grid">
          {iconNames.map((name) => (
            <div key={name} className="icon-grid__item">
              <Icon name={name} size={16} />
              <span className="text-caption">{name}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
