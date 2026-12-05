import { useEffect } from "react";
import { createPortal } from "react-dom";
import stage from "../../icons/whatsapp-phone.png";
import instagramLogo from "../assets/channels/instagram.svg";
import { Button } from "../components/Button/Button";
import { Icon } from "../components/Icon/Icon";
import "./Agents.css";

type AgentsProps = {
  view: "empty" | "create" | "board";
  storeLinked: boolean;
  instagramLinked: boolean;
  onCreate: () => void;
  onBack: () => void;
  onConnectStore: () => void;
  onContinue: () => void;
  onConnectInstagram: () => void;
};

export function Agents({
  view,
  storeLinked,
  instagramLinked,
  onCreate,
  onBack,
  onConnectStore,
  onContinue,
  onConnectInstagram,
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

  if (view === "board") {
    return <AgentBoard instagramLinked={instagramLinked} onConnectInstagram={onConnectInstagram} />;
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
  onConnectInstagram,
}: {
  instagramLinked: boolean;
  onConnectInstagram: () => void;
}) {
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
            {instagramLinked ? <AssignedAgent /> : <UnassignedAgent />}
            {instagramLinked ? (
              <button className="text-link" type="button">
                Change
              </button>
            ) : (
              <Button variant="secondary" onClick={onConnectInstagram}>
                Connect agent
              </Button>
            )}
          </div>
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
          <article className="panel agent-card">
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
                <span className="agent-card__channel" title="Website">
                  <Icon name="message-circle" size={12} />
                </span>
              </span>
            </div>
          </article>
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
