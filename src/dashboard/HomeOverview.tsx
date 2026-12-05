import { useEffect, useRef, useState } from "react";
import miaPhoto from "../assets/mia.jpg";
import instagramLogo from "../assets/channels/instagram.svg";
import messengerLogo from "../assets/channels/messenger.svg";
import whatsappLogo from "../assets/channels/whatsapp.svg";
import { Button } from "../components/Button/Button";
import { Icon, type IconName } from "../components/Icon/Icon";
import "./HomeOverview.css";

type HomeOverviewProps = {
  onNavigate: (id: string) => void;
  connected: { whatsapp: boolean; facebook: boolean };
  onConnectChannel: (id: "whatsapp" | "facebook") => void;
};

const ranges = [
  { id: "7", label: "Last 7 days", start: "Sat, 28 Nov", end: "Sat, 5 Dec", compare: "7 days" },
  { id: "30", label: "Last 30 days", start: "Fri, 6 Nov", end: "Sat, 5 Dec", compare: "30 days" },
  { id: "90", label: "Last 90 days", start: "Mon, 7 Sep", end: "Sat, 5 Dec", compare: "90 days" },
] as const;

type RangeId = (typeof ranges)[number]["id"];

const planChannels: { id: "whatsapp" | "facebook"; name: string; logo: string; detail: string }[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    logo: whatsappLogo,
    detail: "Broadcasts, order updates and the AI agent on one number.",
  },
  {
    id: "facebook",
    name: "Facebook",
    logo: messengerLogo,
    detail: "Page messages land in the same inbox.",
  },
];

export function HomeOverview({ onNavigate, connected, onConnectChannel }: HomeOverviewProps) {
  const [rangeId, setRangeId] = useState<RangeId>("30");
  const [rangeOpen, setRangeOpen] = useState(false);
  const rangeRef = useRef<HTMLDivElement>(null);
  const range = ranges.find((item) => item.id === rangeId) ?? ranges[1];

  useEffect(() => {
    if (!rangeOpen) return;

    function onPointer(event: MouseEvent) {
      if (!rangeRef.current?.contains(event.target as Node)) setRangeOpen(false);
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setRangeOpen(false);
    }

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [rangeOpen]);

  return (
    <div className="overview">
      <div className="overview__lead">
        <section className="overview__section" aria-labelledby="running-title">
          <h2 id="running-title" className="overview__title">
            Running now
          </h2>
          <div className="running">
            <Metric icon="inbox" label="Inbox" value="0" meta="waiting · everyone answered" />
            <Metric icon="message-circle" label="Website chat" value="0" meta="visitor chats in this period" />
          </div>
        </section>

        <section className="overview__section" aria-labelledby="results-title">
          <div className="overview__head">
            <h2 id="results-title" className="overview__title">
              Results
            </h2>
            <div className="range" ref={rangeRef}>
              <button
                className="range__button"
                type="button"
                aria-expanded={rangeOpen}
                aria-haspopup="menu"
                onClick={() => setRangeOpen((open) => !open)}
              >
                {range.label}
                <Icon name="chevron-down" size={14} />
              </button>
              {rangeOpen ? (
                <ul className="range__menu" role="menu">
                  {ranges.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="menuitem"
                        aria-current={item.id === rangeId ? "true" : undefined}
                        onClick={() => {
                          setRangeId(item.id);
                          setRangeOpen(false);
                        }}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>

          <article className="panel results">
            <div className="results__copy">
              <p className="results__value">2</p>
              <p className="results__detail">
                Conversations, vs the {range.compare} before. <strong>0%</strong> answered by your AI agent.
              </p>
              <button className="link" type="button">
                Connect your store
              </button>
            </div>
            <div className="chart">
              <div
                className="chart__plot"
                role="img"
                aria-label={`2 conversations on ${range.end}. No other conversations in this period.`}
              >
                {Array.from({ length: rangeId === "7" ? 7 : 30 }, (_, index) => {
                  const last = index === (rangeId === "7" ? 6 : 29);
                  return <span key={index} className={last ? "chart__bar chart__bar--active" : "chart__bar"} />;
                })}
              </div>
              <div className="chart__axis">
                <span>{range.start}</span>
                <span>{range.end}</span>
              </div>
            </div>
          </article>
        </section>
      </div>

      <section className="overview__section" aria-labelledby="look-title">
        <h2 id="look-title" className="overview__title">
          Worth a look
        </h2>
        <div className="look">
          <article className="panel channels">
            <header className="channels__head">
              <h3 className="channels__title">Channels</h3>
              <button type="button" className="link">
                All healthy
              </button>
            </header>
            <ul className="channels__list">
              <li className="channel">
                <span className="channel__mark">
                  <img src={instagramLogo} alt="" />
                </span>
                <span className="channel__copy">
                  <span className="channel__name">unfold</span>
                  <span className="channel__meta">
                    @unfoldpattern · Receiving messages · <time dateTime="2026-12-05T00:00:00">9h</time>
                  </span>
                </span>
                <span className="sidebar__badge sidebar__badge--green">Connected</span>
              </li>
              <li className="channel">
                <span className="channel__mark">
                  <Icon name="message-circle" size={16} />
                </span>
                <span className="channel__copy">
                  <span className="channel__name">Website</span>
                  <span className="channel__meta">unfoldpattern.com · AI agent answering</span>
                </span>
                <span className="sidebar__badge sidebar__badge--green">Connected</span>
              </li>
              {planChannels
                .filter((item) => connected[item.id])
                .map((item) => (
                  <li className="channel" key={item.id}>
                    <span className="channel__mark">
                      <img src={item.logo} alt="" />
                    </span>
                    <span className="channel__copy">
                      <span className="channel__name">{item.name}</span>
                      <span className="channel__meta">Unfold · Receiving messages</span>
                    </span>
                    <span className="sidebar__badge sidebar__badge--green">Connected</span>
                  </li>
                ))}
            </ul>
            {planChannels.some((item) => !connected[item.id]) ? (
            <div className="channels__plan">
              <p>Included in your plan</p>
              <ul className="channels__list">
                {planChannels
                  .filter((item) => !connected[item.id])
                  .map((item) => (
                  <li className="channel" key={item.id}>
                    <span className="channel__mark">
                      <img src={item.logo} alt="" />
                    </span>
                    <span className="channel__copy">
                      <span className="channel__name">{item.name}</span>
                      <span className="channel__meta">{item.detail}</span>
                    </span>
                    <button
                      className="channel__connect"
                      type="button"
                      onClick={() => onConnectChannel(item.id)}
                    >
                      Connect
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            ) : null}
          </article>

          <div className="look__side">
          <button className="panel unread" type="button" onClick={() => onNavigate("inbox")}>
            <span className="unread__label">Unread</span>
            <span className="unread__person">
              <img className="unread__avatar" src={miaPhoto} alt="" />
              <span className="unread__who">
                <span className="unread__name">
                  Leo
                  <Icon name="check" size={12} />
                </span>
                <span className="unread__preview">hi</span>
              </span>
              <span className="unread__side">
                <time dateTime="2026-12-05T00:00:00">9h</time>
                <span className="badge">1</span>
              </span>
            </span>
          </button>

          <article className="panel news">
            <span className="mark">
              <Icon name="spur" size={18} />
            </span>
            <p className="news__when">
              <time dateTime="2026-10-21">21 Oct</time>
              <span className="pill">New</span>
            </p>
            <h3 className="news__title">Welcome to the new Spur</h3>
            <p className="news__copy">
              Rebuilt from the ground up: a home page that tells you what needs you, a faster inbox, and every
              channel in one calm place. Same account, same data.
            </p>
          </article>
          </div>
        </div>
      </section>

      <section className="overview__section" aria-labelledby="quiet-title">
        <h2 id="quiet-title" className="overview__title">
          Quiet this period
        </h2>
        <div className="overview__grid">
          <article className="panel quiet">
            <span className="mark">
              <Icon name="ai-agents" size={18} />
            </span>
            <div className="quiet__body">
              <p className="quiet__kicker">AI agent</p>
              <h3 className="quiet__title">No AI replies in this period</h3>
              <p className="quiet__meta">Connected on 1 channel</p>
              <button className="link" type="button" onClick={() => onNavigate("agents")}>
                Check the agent
              </button>
            </div>
          </article>
          <article className="panel quiet">
            <span className="mark">
              <Icon name="comment-to-dm" size={18} />
            </span>
            <div className="quiet__body">
              <p className="quiet__kicker">Comment to DM</p>
              <h3 className="quiet__title">Turn comments into sales</h3>
              <button className="link" type="button" onClick={() => onNavigate("comment-to-dm")}>
                Pick a post
              </button>
            </div>
          </article>
        </div>
      </section>

      <section className="overview__section" aria-labelledby="resources-title">
        <h2 id="resources-title" className="overview__title">
          Resources
        </h2>
        <div className="overview__grid">
          <article className="panel resource">
            <div className="resource__label">
              <span className="mark mark--muted">
                <Icon name="payments" size={16} />
              </span>
              AI credits
            </div>
            <p className="resource__value">699</p>
            <p className="resource__meta">1 used this month · 700 more on 04 Jan</p>
            <div className="resource__foot">
              <button className="link" type="button">
                View credits
              </button>
              <Button variant="secondary">Buy credits</Button>
            </div>
          </article>
          <article className="panel resource">
            <div className="resource__label">
              <span className="mark mark--muted">
                <Icon name="contact" size={16} />
              </span>
              Seats
            </div>
            <p className="resource__value">1 of 2</p>
            <p className="resource__meta">1 seat free on your plan</p>
            <div className="resource__foot">
              <button className="link" type="button">
                Team
              </button>
              <Button variant="secondary">Invite</Button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

function Metric({
  icon,
  label,
  value,
  meta,
}: {
  icon: IconName;
  label: string;
  value: string;
  meta: string;
}) {
  return (
    <article className="panel metric">
      <p className="metric__label">
        <Icon name={icon} size={16} />
        {label}
      </p>
      <p className="metric__value">{value}</p>
      <p className="metric__meta">{meta}</p>
    </article>
  );
}
