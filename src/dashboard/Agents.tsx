import { useEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import stage from "../../icons/whatsapp-phone.png";
import instagramLogo from "../assets/channels/instagram.svg";
import { Button } from "../components/Button/Button";
import { Icon, type IconName } from "../components/Icon/Icon";
import "./Agents.css";

type MessagingAccount = {
  id: "WhatsApp" | "Facebook";
  name: string;
  meta: string;
  logo: string;
  linked: boolean;
};

type AgentsProps = {
  view: "empty" | "create" | "board" | "detail";
  storeLinked: boolean;
  instagramLinked: boolean;
  channel: string | null;
  highlightTest: boolean;
  guideChannel: string | null;
  messagingAccounts: MessagingAccount[];
  onCreate: () => void;
  onBack: () => void;
  onConnectStore: () => void;
  onContinue: () => void;
  onConnectAgent: (id: "Instagram" | "WhatsApp" | "Facebook") => void;
  onOpenAgent: () => void;
  onTestDone?: () => void;
};

export function Agents({
  view,
  storeLinked,
  instagramLinked,
  channel,
  highlightTest,
  guideChannel,
  messagingAccounts,
  onCreate,
  onBack,
  onConnectStore,
  onContinue,
  onConnectAgent,
  onOpenAgent,
  onTestDone,
}: AgentsProps) {
  if (view === "create") {
    return (
      <CreateAgent
        storeLinked={storeLinked}
        onBack={onBack}
        onConnectStore={onConnectStore}
        onContinue={onContinue}
      />
    );
  }

  if (view === "detail") {
    return (
      <AgentDetail
        storeLinked={storeLinked}
        instagramLinked={instagramLinked}
        channel={channel}
        highlightTest={highlightTest}
        messagingAccounts={messagingAccounts}
        onTestDone={onTestDone}
        onBack={onBack}
      />
    );
  }

  if (view === "board") {
    return (
      <AgentBoard
        instagramLinked={instagramLinked}
        guideChannel={guideChannel}
        messagingAccounts={messagingAccounts}
        onConnectAgent={onConnectAgent}
        onOpenAgent={onOpenAgent}
      />
    );
  }

  return (
    <section className="agents" aria-labelledby="agents-title">
      <header className="agents__head">
        <div>
          <h1 id="agents-title">AI agents</h1>
          <p className="agents__lede">Automate conversations with intelligent AI agents</p>
        </div>
      </header>
      <div className="agents-empty panel">
        <span className="agents-empty__mark">
          <Icon name="ai-agents" size={22} />
        </span>
        <h2>No agents yet.</h2>
        <p>
          Create your first AI agent to start automating support, generating leads, and answering
          customer questions.
        </p>
        <Button onClick={onCreate}>+ New AI agent</Button>
      </div>
    </section>
  );
}

function CreateAgent({
  storeLinked,
  onBack,
  onConnectStore,
  onContinue,
}: {
  storeLinked: boolean;
  onBack: () => void;
  onConnectStore: () => void;
  onContinue: () => void;
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onBack();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onBack]);

  return createPortal(
    <section className="create-screen" role="dialog" aria-modal="true" aria-labelledby="create-agent-title">
      <header className="create-screen__bar">
        <button className="agents__back" type="button" onClick={onBack}>
          <Icon name="chevron-down" size={16} />
          Create AI agent
        </button>
      </header>
      <div className="create-screen__main">
        <div className="create-screen__body">
          <div className="create-screen__form">
            <span className="chip chip--brand">AI agent</span>
            <h1 id="create-agent-title">Connect your Shopify store</h1>
            <p className="agents__lede">
              Connect Shopify to automatically train an AI agent on your products, pages, and store
              policies.
            </p>
            <div className={storeLinked ? "store-card store-card--linked" : "store-card"}>
              <span className="store-card__mark" aria-hidden="true">
                <StoreMark />
              </span>
              <span>
                <span className="store-card__title">{storeLinked ? "Unfold" : "No store connected"}</span>
                <span className="store-card__meta">
                  {storeLinked ? "Shopify connected" : "Link your Shopify store to get started"}
                </span>
              </span>
            </div>
            <div className="create-screen__actions">
              {storeLinked ? (
                <Button onClick={onContinue}>Continue</Button>
              ) : (
                <Button className="create-screen__go" icon="chevron-down" iconPosition="end" onClick={onConnectStore}>
                  Connect Shopify
                </Button>
              )}
              <div className="agents-or">Or</div>
              <Button variant="secondary" disabled>
                Set up manually with other sources
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="create-screen__stage">
        <img src={stage} alt="" />
      </div>
    </section>,
    document.body,
  );
}

function AgentBoard({
  instagramLinked,
  guideChannel,
  messagingAccounts,
  onConnectAgent,
  onOpenAgent,
}: {
  instagramLinked: boolean;
  guideChannel: string | null;
  messagingAccounts: MessagingAccount[];
  onConnectAgent: (id: "Instagram" | "WhatsApp" | "Facebook") => void;
  onOpenAgent: () => void;
}) {
  const connectRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!guideChannel) return;
    connectRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [guideChannel]);

  return (
    <section className="agents" aria-labelledby="agents-title">
      <header className="agents__head">
        <div>
          <h1 id="agents-title">AI agents</h1>
          <p className="agents__lede">Automate conversations with intelligent AI agents</p>
        </div>
        <Button disabled>+ New agent</Button>
      </header>

      <div className="plan-note">
        <span className="plan-note__mark" aria-hidden="true">
          <Icon name="info" size={18} />
        </span>
        <p>Your plan includes 1 AI agent and you have 1. Buy another agent to create a new one.</p>
        <Button variant="secondary">Buy an agent</Button>
      </div>

      <section className="agents__section" aria-labelledby="agent-channels-title">
        <header className="agents__section-head">
          <h2 id="agent-channels-title">Channels</h2>
          <p>Each channel is answered by one agent</p>
        </header>
        <div className="panel agent-table">
          <div className="agent-table__row agent-table__row--head">
            <span>Channel</span>
            <span>AI agent</span>
            <span />
          </div>
          <div className="agent-table__row">
            <div className="agent-channel">
              <span className="agent-channel__mark">
                <img src={instagramLogo} alt="" />
              </span>
              <span>
                <span className="agent-channel__name">unfold</span>
                <span className="agent-channel__meta">@unfoldpattern</span>
              </span>
            </div>
            {instagramLinked || guideChannel === "Instagram" ? <AssignedAgent /> : <UnassignedAgent />}
            <ChannelAction
              linked={instagramLinked}
              guide={guideChannel === "Instagram"}
              connectRef={guideChannel === "Instagram" ? connectRef : undefined}
              onConnect={() => onConnectAgent("Instagram")}
            />
          </div>
          {messagingAccounts.map((account) => (
            <div className="agent-table__row" key={account.id}>
              <div className="agent-channel">
                <span className="agent-channel__mark">
                  <img src={account.logo} alt="" />
                </span>
                <span>
                  <span className="agent-channel__name">{account.name}</span>
                  <span className="agent-channel__meta">{account.meta}</span>
                </span>
              </div>
              {account.linked || guideChannel === account.id ? <AssignedAgent /> : <UnassignedAgent />}
              <ChannelAction
                linked={account.linked}
                guide={guideChannel === account.id}
                connectRef={guideChannel === account.id ? connectRef : undefined}
                onConnect={() => onConnectAgent(account.id)}
              />
            </div>
          ))}
          <div className="agent-table__row">
            <div className="agent-channel">
              <span className="agent-channel__mark">
                <Icon name="message-circle" size={18} />
              </span>
              <span>
                <span className="agent-channel__name">unfoldpattern.com</span>
                <span className="agent-channel__meta">https://unfoldpattern.com</span>
              </span>
            </div>
            <AssignedAgent />
            <button className="text-link" type="button">
              Change
            </button>
          </div>
        </div>
      </section>

      <section className="agents__section" aria-labelledby="all-agents-title">
        <h2 id="all-agents-title">All agents</h2>
        <div className="agent-cards">
          <button className="panel agent-card" type="button" onClick={onOpenAgent}>
            <div className="agent-card__top">
              <span className="agent-channel__mark agent-channel__mark--brand">
                <Icon name="ai-agents" size={18} />
              </span>
              <span>
                <span className="agent-channel__name">My AI Agent</span>
                <span className="agent-channel__meta">13 actions configured</span>
              </span>
            </div>
            <div className="agent-card__foot">
              <span className="agent-card__live">
                <span className="agent-card__dot" aria-hidden="true" />
                Live on
              </span>
              <span className="agent-card__channels">
                {instagramLinked ? (
                  <span className="agent-card__channel" title="Instagram">
                    <img src={instagramLogo} alt="" />
                  </span>
                ) : null}
                {messagingAccounts
                  .filter((account) => account.linked)
                  .map((account) => (
                    <span className="agent-card__channel" title={account.name} key={account.id}>
                      <img src={account.logo} alt="" />
                    </span>
                  ))}
                <span className="agent-card__channel" title="Website">
                  <Icon name="message-circle" size={14} />
                </span>
              </span>
            </div>
          </button>
          <div className="agent-card agent-card--new">
            <span className="agent-card__plus" aria-hidden="true">
              +
            </span>
            <span>Create new agent</span>
          </div>
        </div>
      </section>
    </section>
  );
}

const agentTabs: { id: string; label: string; icon: IconName }[] = [
  { id: "behavior", label: "Behavior", icon: "sliders" },
  { id: "capabilities", label: "Capabilities", icon: "sidekick" },
  { id: "knowledge", label: "Knowledge", icon: "file" },
  { id: "channels", label: "Channels", icon: "broadcasts" },
  { id: "settings", label: "Settings", icon: "settings" },
];

const testPrompts = [
  "Do you have any sofas under ₹30,000 for a small living room?",
  "What is your return policy if the furniture doesn't fit my space?",
  "Do you offer home delivery and how long does it usually take?",
  "Can I pay for my furniture in installments or with EMI?",
];

function AgentDetail({
  storeLinked,
  instagramLinked,
  channel,
  highlightTest,
  messagingAccounts,
  onTestDone,
  onBack,
}: {
  storeLinked: boolean;
  instagramLinked: boolean;
  channel: string | null;
  highlightTest: boolean;
  messagingAccounts: MessagingAccount[];
  onTestDone?: () => void;
  onBack: () => void;
}) {
  const [draft, setDraft] = useState("");
  const guided = Boolean(onTestDone);

  function send(text: string) {
    if (!guided || !text.trim()) return;
    setDraft("");
    onTestDone?.();
  }
  const website = storeLinked || channel === "Website chat";
  const instagram = instagramLinked || channel === "Instagram";
  const messagingRows = [
    ...(instagram ? [{ name: "unfold", meta: "@unfoldpattern", logo: instagramLogo }] : []),
    ...messagingAccounts
      .filter((account) => account.linked)
      .map((account) => ({ name: account.name, meta: account.meta, logo: account.logo })),
  ];
  const liveCount = (website ? 1 : 0) + messagingRows.length;
  const liveLabel =
    liveCount === 0 ? "Not live yet" : liveCount === 1 ? "Live on 1 channel" : `Live on ${liveCount} channels`;

  return (
    <section className="agent-detail" aria-labelledby="agent-detail-title">
      <div className="agent-detail__main">
      <header className="agent-detail__bar">
        <button className="agents__back" type="button" onClick={onBack}>
          <Icon name="chevron-down" size={16} />
          <h1 id="agent-detail-title">My AI Agent</h1>
        </button>
        <span className={liveCount > 0 ? "chip chip--green" : "chip"}>{liveLabel}</span>
        <span className="agent-card__channels">
          {website ? (
            <span className="agent-card__channel" title="Website">
              <Globe />
            </span>
          ) : null}
          {messagingRows.map((item) => (
            <span className="agent-card__channel" title={item.name} key={item.name}>
              <img src={item.logo} alt="" />
            </span>
          ))}
        </span>
        <span className="agent-detail__save">
          <Icon name="check" size={14} />
          Changes save automatically
        </span>
      </header>

      <div className="agent-tabs" role="tablist" aria-label="Agent">
        {agentTabs.map((tab) => {
          const current = tab.id === "channels";
          return (
            <button
              key={tab.id}
              className="agent-tabs__tab"
              type="button"
              role="tab"
              aria-selected={current}
              tabIndex={current ? 0 : -1}
            >
              <Icon name={tab.icon} size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

          <header className="agent-detail__intro">
            <h2>Channels</h2>
            <p>Where this agent replies to customers. Each channel has one AI agent at a time.</p>
          </header>

          {website ? (
            <section className="agent-block" aria-labelledby="website-channel-title">
              <div className="agent-block__copy">
                <h3 id="website-channel-title">
                  <Globe />
                  Website
                </h3>
                <p>Connect My AI Agent to your Shopify store so it answers shoppers on your storefront.</p>
              </div>
              <div className="panel agent-row">
                <span className="agent-channel__mark">
                  <Globe />
                </span>
                <span className="agent-row__copy">
                  <span className="agent-channel__name">unfoldpattern.com</span>
                  <span className="agent-channel__meta">Connected via script</span>
                </span>
                <span className="agent-row__actions">
                  <button className="agent-icon-button" type="button" aria-label="Website settings">
                    <Icon name="settings" size={16} />
                  </button>
                  <span className="chip chip--green">Connected</span>
                  <Button variant="secondary">Disconnect</Button>
                </span>
              </div>
            </section>
          ) : null}

          <section className="agent-block" aria-labelledby="messaging-channel-title">
            <div className="agent-block__head">
              <div className="agent-block__copy">
                <h3 id="messaging-channel-title">
                  <Icon name="message-circle" size={16} />
                  Messaging
                </h3>
              </div>
              <div className="agent-block__actions">
                <Button
                  className={highlightTest ? "guide-target" : undefined}
                  variant="secondary"
                  aria-current={highlightTest ? "step" : undefined}
                  onClick={guided ? () => send("Test with a contact") : undefined}
                >
                  Test with a contact
                </Button>
                <Button variant="secondary">Connect channel</Button>
              </div>
            </div>
            {messagingRows.map((item) => (
              <div className="panel agent-row" key={item.name}>
                <span className="agent-channel__mark">
                  <img src={item.logo} alt="" />
                </span>
                <span className="agent-row__copy">
                  <span className="agent-channel__name">{item.name}</span>
                  <span className="agent-channel__meta">{item.meta}</span>
                </span>
                <span className="agent-row__actions">
                  <Button variant="secondary">Disconnect</Button>
                  <button className="agent-icon-button agent-icon-button--more" type="button" aria-label="More">
                    ···
                  </button>
                </span>
              </div>
            ))}
          </section>
      </div>

      <aside className="agent-sandbox" aria-label="Test your agent">
          <header className="agent-sandbox__bar">
            <span className="agent-channel__mark agent-channel__mark--brand">
              <Icon name="spur" size={16} />
            </span>
            <span className="agent-sandbox__name">My AI Agent</span>
            <span className="chip">Sandbox</span>
          </header>
          <div className="agent-sandbox__empty">
            <span className="agents-empty__mark">
              <Icon name="sidekick" size={22} />
            </span>
            <h2>Test your agent</h2>
            <p>Send a message to preview how your agent responds. This is a free test — no credits used.</p>
          </div>
          <div className="agent-sandbox__prompts">
            {testPrompts.map((prompt) =>
              guided ? (
                <button key={prompt} className="agent-sandbox__prompt" type="button" onClick={() => send(prompt)}>
                  {prompt}
                </button>
              ) : (
                <p key={prompt} className="agent-sandbox__prompt">
                  {prompt}
                </p>
              ),
            )}
          </div>
          <form
            className="agent-sandbox__composer"
            onSubmit={(event) => {
              event.preventDefault();
              send(draft);
            }}
          >
            <input
              aria-label="Message"
              placeholder="Type a message..."
              readOnly={!guided}
              value={guided ? draft : ""}
              onChange={(event) => setDraft(event.target.value)}
            />
            <button className="agent-sandbox__send" type="submit" aria-label="Send" disabled={!guided || !draft.trim()}>
              <Icon name="sidekick" size={16} />
            </button>
          </form>
      </aside>
    </section>
  );
}

function ChannelAction({
  linked,
  guide,
  connectRef,
  onConnect,
}: {
  linked: boolean;
  guide: boolean;
  connectRef?: RefObject<HTMLSpanElement | null>;
  onConnect: () => void;
}) {
  if (linked) {
    return (
      <button className="text-link" type="button">
        Change
      </button>
    );
  }

  return (
    <span ref={connectRef}>
      <Button
        variant="secondary"
        className={guide ? "guide-target" : undefined}
        aria-current={guide ? "step" : undefined}
        onClick={onConnect}
      >
        Connect agent
      </Button>
    </span>
  );
}

function Globe() {
  return (
    <svg className="agent-globe" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 1.75c1.7 1.85 2.6 4 2.6 6.25S9.7 12.4 8 14.25C6.3 12.4 5.4 10.25 5.4 8S6.3 3.6 8 1.75Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.1 8h11.8M3 5h10M3 11h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function AssignedAgent() {
  return (
    <span className="assigned">
      <span className="agent-channel__mark agent-channel__mark--brand">
        <Icon name="ai-agents" size={14} />
      </span>
      My AI Agent
    </span>
  );
}

function UnassignedAgent() {
  return (
    <span className="unassigned">
      <span className="unassigned__ring" aria-hidden="true" />
      Unknown agent
    </span>
  );
}

function StoreMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M4.2 6.2 5 3.8h8l.8 2.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 6.2h11l-.8 8.2a1 1 0 0 1-1 .8H5.3a1 1 0 0 1-1-.8L3.5 6.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M7 8.4v1.1a2 2 0 0 0 4 0V8.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
