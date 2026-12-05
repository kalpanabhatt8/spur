import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import instagramLogo from "../assets/channels/instagram.svg";
import messengerLogo from "../assets/channels/messenger.svg";
import whatsappLogo from "../assets/channels/whatsapp.svg";
import { Button } from "../components/Button/Button";
import { Icon, type IconName } from "../components/Icon/Icon";
import { SearchDialog } from "../components/SearchDialog/SearchDialog";
import { SearchField } from "../components/SearchField/SearchField";
import { SetupCard } from "../components/SetupCard/SetupCard";
import { Sidebar } from "../components/Sidebar/Sidebar";
import { TrialBanner } from "../components/TrialBanner/TrialBanner";
import { Confetti } from "../components/Confetti/Confetti";
import { Agents } from "./Agents";
import { HomeOverview } from "./HomeOverview";
import { findNavItem } from "./nav";
import "./Dashboard.css";

type Channel = {
  name: string;
  logo?: string;
  icon?: IconName;
};

const channels: Channel[] = [
  { name: "Instagram", logo: instagramLogo },
  { name: "WhatsApp", logo: whatsappLogo },
  { name: "Messenger", logo: messengerLogo },
  { name: "Website chat", icon: "message-circle" },
];

const accountName = "Kalpana Bhatt";

const workspaces = [
  { id: "unfold", name: "Unfold", plan: "AI Start", domain: "unfoldpattern.com" },
  { id: "pattern", name: "Pattern", plan: "AI Start", domain: "unfoldpattern.com" },
];

function accountInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const letters = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : name.slice(0, 2);
  return letters.toUpperCase();
}

export function Dashboard() {
  const [activeId, setActiveId] = useState("home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [channelOpen, setChannelOpen] = useState(false);
  const [channel, setChannel] = useState<string | null>(null);
  const [completedStep, setCompletedStep] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [trialBanner, setTrialBanner] = useState(true);
  const [agentReady, setAgentReady] = useState(false);
  const [agentView, setAgentView] = useState<"empty" | "create" | "board">("empty");
  const [storeLinked, setStoreLinked] = useState(false);
  const [instagramLinked, setInstagramLinked] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [workspaceId, setWorkspaceId] = useState(workspaces[0].id);
  const [menuPos, setMenuPos] = useState({ top: 0, right: 0 });
  const [helpPos, setHelpPos] = useState({ top: 0, right: 0 });
  const accountRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const helpRef = useRef<HTMLButtonElement>(null);
  const helpMenuRef = useRef<HTMLDivElement>(null);
  const helpTimer = useRef<number | null>(null);
  const page = findNavItem(activeId);

  function selectNav(id: string) {
    setActiveId(id);
    setChannelOpen(false);
    if (id === "agents") setAgentView(agentReady ? "board" : "empty");
  }

  function openCreate() {
    setActiveId("agents");
    setAgentView("create");
    setChannelOpen(false);
  }

  function openReplies() {
    setActiveId("agents");
    setAgentView(agentReady ? "board" : "create");
    setChannelOpen(false);
  }

  useEffect(() => {
    if (completedStep === 3) setCelebrate(true);
  }, [completedStep]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useLayoutEffect(() => {
    if (!accountOpen || !triggerRef.current) return;

    function place() {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      setMenuPos({ top: rect.bottom + 8, right: window.innerWidth - rect.right });
    }

    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [accountOpen]);

  useEffect(() => {
    if (accountOpen) return;
    setHelpOpen(false);
  }, [accountOpen]);

  function openHelp() {
    if (helpTimer.current) window.clearTimeout(helpTimer.current);
    setHelpOpen(true);
  }

  function scheduleCloseHelp() {
    if (helpTimer.current) window.clearTimeout(helpTimer.current);
    helpTimer.current = window.setTimeout(() => setHelpOpen(false), 140);
  }

  useLayoutEffect(() => {
    if (!helpOpen) return;

    function place() {
      const parent = menuRef.current;
      const help = helpRef.current;
      if (!parent || !help) return;
      const parentRect = parent.getBoundingClientRect();
      const helpRect = help.getBoundingClientRect();
      setHelpPos({ top: helpRect.top, right: window.innerWidth - parentRect.left + 8 });
    }

    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [helpOpen]);

  useEffect(() => {
    if (!accountOpen) return;

    function onPointer(event: MouseEvent) {
      const target = event.target as Node;
      if (
        accountRef.current?.contains(target) ||
        menuRef.current?.contains(target) ||
        helpMenuRef.current?.contains(target)
      ) {
        return;
      }
      setAccountOpen(false);
    }

    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (helpOpen) {
        setHelpOpen(false);
        return;
      }
      setAccountOpen(false);
    }

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [accountOpen, helpOpen]);

  useEffect(() => {
    if (!channelOpen) return;
    function closeOnOutsideClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest(".setup-card__action")) setChannelOpen(false);
    }
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [channelOpen]);

  return (
    <div className="app">
      {trialBanner ? <TrialBanner onDismiss={() => setTrialBanner(false)} /> : null}
      {celebrate ? <Confetti onDone={() => setCelebrate(false)} /> : null}

      <div className="shell">
        <Sidebar
          collapsed={collapsed}
          activeId={activeId}
          onToggle={() => setCollapsed((value) => !value)}
          onSelect={selectNav}
        />

        <div className="shell__main">
          <header className="topbar">
            <SearchField onOpen={() => setSearchOpen(true)} />
            <div className="topbar__actions" ref={accountRef}>
              <button className="topbar__icon topbar__sidekick" type="button" aria-label="Open sidekick">
                <Icon name="sidekick" size={16} />
              </button>
              <button
                ref={triggerRef}
                className="topbar__avatar"
                type="button"
                aria-label={accountName}
                aria-haspopup="dialog"
                aria-expanded={accountOpen}
                aria-controls="account-menu"
                onClick={() => setAccountOpen((open) => !open)}
              >
                <span className="account-menu__avatar" aria-hidden="true">
                  {accountInitials(accountName)}
                </span>
              </button>
            </div>
          </header>

          <main className="shell__content">
            {activeId === "home" ? (
              <>
                <Home
                  channel={channel}
                  channelOpen={channelOpen}
                  completedStep={completedStep}
                  onStart={openCreate}
                  onToggleChannel={() => setChannelOpen((open) => !open)}
                  onSelectChannel={(next) => {
                    setChannel(next);
                    setChannelOpen(false);
                    setCompletedStep((done) => Math.max(done, 2));
                  }}
                  onEnableReplies={openReplies}
                />
                <HomeOverview onNavigate={selectNav} />
              </>
            ) : activeId === "agents" ? (
              <Agents
                view={agentView}
                storeLinked={storeLinked}
                instagramLinked={instagramLinked}
                onCreate={() => setAgentView("create")}
                onBack={() => setAgentView(agentReady ? "board" : "empty")}
                onConnectStore={() => setStoreLinked(true)}
                onContinue={() => {
                  setAgentReady(true);
                  setCompletedStep((done) => Math.max(done, 1));
                  setAgentView("board");
                }}
                onConnectInstagram={() => {
                  setInstagramLinked(true);
                  setCompletedStep((done) => (done >= 2 ? 3 : done));
                }}
              />
            ) : (
              <section className="page">
                <h1>{page?.label ?? "Settings"}</h1>
              </section>
            )}
          </main>
        </div>

        <SearchDialog
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelect={selectNav}
        />

        {accountOpen
          ? createPortal(
              <>
              <div
                ref={menuRef}
                id="account-menu"
                className="account-menu"
                role="dialog"
                aria-label="Account"
                style={{ top: menuPos.top, right: menuPos.right }}
              >
                <div className="account-menu__profile">
                  <span className="account-menu__avatar">{accountInitials(accountName)}</span>
                  <span className="account-menu__profile-copy">
                    <span className="account-menu__title">{accountName}</span>
                    <span className="account-menu__meta">kalpanabhatt818@gmail.com</span>
                  </span>
                </div>

                <div className="account-menu__rule" role="separator" />

                <div className="account-menu__body">
                  <div className="account-menu__section">
                    <p className="account-menu__label">Workspace</p>
                    {workspaces.map((workspace) => {
                      const active = workspace.id === workspaceId;
                      return (
                        <button
                          key={workspace.id}
                          className={
                            active
                              ? "account-menu__workspace account-menu__workspace--active"
                              : "account-menu__workspace"
                          }
                          type="button"
                          aria-current={active ? "true" : undefined}
                          onClick={() => setWorkspaceId(workspace.id)}
                        >
                          <span className="account-menu__workspace-copy">
                            <span className="account-menu__title">{workspace.name}</span>
                            <span className="account-menu__workspace-meta">
                              <span className="sidebar__badge">{workspace.plan}</span>
                              <span className="account-menu__meta">{workspace.domain}</span>
                            </span>
                          </span>
                          {active ? <Icon name="check" size={16} /> : null}
                        </button>
                      );
                    })}
                  </div>

                  <div className="account-menu__rule" role="separator" />

                  <div className="account-menu__section">
                    <button className="nav-item" type="button" onClick={() => setAccountOpen(false)}>
                      <Icon name="settings" size={16} />
                      <span>Account settings</span>
                    </button>
                    <button className="nav-item" type="button" onClick={() => setAccountOpen(false)}>
                      <Icon name="payments" size={16} />
                      <span>Billing</span>
                    </button>
                    <button className="nav-item account-menu__theme" type="button">
                      <Icon name="sun" size={16} />
                      <span>Theme</span>
                      <span className="account-menu__theme-value">
                        Light
                        <Icon name="chevron-down" size={14} />
                      </span>
                    </button>
                    <button
                      ref={helpRef}
                      className={helpOpen ? "nav-item nav-item--active" : "nav-item"}
                      type="button"
                      aria-expanded={helpOpen}
                      aria-haspopup="dialog"
                      aria-controls="help-menu"
                      onMouseEnter={openHelp}
                      onMouseLeave={scheduleCloseHelp}
                      onFocus={openHelp}
                      onClick={openHelp}
                    >
                      <Icon name="feedback" size={16} />
                      <span>Help</span>
                    </button>
                  </div>

                  <div className="account-menu__rule" role="separator" />

                  <div className="account-menu__section">
                    <button className="nav-item" type="button" onClick={() => setAccountOpen(false)}>
                      <Icon name="logout" size={16} />
                      <span>Log out</span>
                    </button>
                  </div>
                </div>
              </div>
              {helpOpen ? (
                <div
                  ref={helpMenuRef}
                  id="help-menu"
                  className="help-menu"
                  role="dialog"
                  aria-label="Help"
                  style={{ top: helpPos.top, right: helpPos.right }}
                  onMouseEnter={openHelp}
                  onMouseLeave={scheduleCloseHelp}
                >
                  <div className="account-menu__section">
                    <p className="account-menu__label">Learn</p>
                    <button className="help-menu__item" type="button">
                      <span className="help-menu__mark">
                        <Icon name="info" size={16} />
                      </span>
                      <span className="account-menu__title">Help Center</span>
                      <Icon name="chevron-down" size={14} />
                    </button>
                    <button className="help-menu__item" type="button">
                      <span className="help-menu__mark">
                        <Icon name="message-templates" size={16} />
                      </span>
                      <span className="account-menu__title">Video tutorials</span>
                      <Icon name="chevron-down" size={14} />
                    </button>
                  </div>

                  <div className="account-menu__rule" role="separator" />

                  <div className="account-menu__section">
                    <p className="account-menu__label">Talk to us</p>
                    <button className="help-menu__item" type="button">
                      <span className="help-menu__mark">
                        <img src={whatsappLogo} alt="" />
                      </span>
                      <span className="help-menu__copy">
                        <span className="account-menu__title">Chat on WhatsApp</span>
                        <span className="account-menu__meta">Back Monday, 10 AM IST</span>
                      </span>
                    </button>
                    <button className="help-menu__item" type="button">
                      <span className="help-menu__mark">
                        <Icon name="mail" size={16} />
                      </span>
                      <span className="help-menu__copy">
                        <span className="account-menu__title">Email support</span>
                        <span className="account-menu__meta">support@spurnow.com</span>
                      </span>
                    </button>
                  </div>

                  <p className="help-menu__hours">Mon–Fri, 10 AM – 6 PM IST</p>
                </div>
              ) : null}
              </>,
              document.body,
            )
          : null}
      </div>
    </div>
  );
}

type HomeProps = {
  channel: string | null;
  channelOpen: boolean;
  completedStep: number;
  onStart: () => void;
  onToggleChannel: () => void;
  onSelectChannel: (channel: string) => void;
  onEnableReplies: () => void;
};

function cardState(step: number, completedStep: number): "current" | "upcoming" {
  return completedStep + 1 === step ? "current" : "upcoming";
}

function Home({
  channel,
  channelOpen,
  completedStep,
  onStart,
  onToggleChannel,
  onSelectChannel,
  onEnableReplies,
}: HomeProps) {
  const connectReady = completedStep === 1;

  return (
    <section className="home" aria-labelledby="welcome-title">
      <h1 id="welcome-title">Welcome, Kalpana! Let's get started</h1>
      <div className="home__cards">
        <SetupCard
          step={1}
          state={cardState(1, completedStep)}
          title="Create your agent"
          description="Train your agent on your business."
          action={
            <Button disabled={completedStep >= 1} onClick={onStart}>
              Start
            </Button>
          }
        />
        <SetupCard
          step={2}
          state={cardState(2, completedStep)}
          title="Connect a channel"
          description="Start with one. Add more later."
          action={
            <>
              <Button
                variant={connectReady ? "primary" : "secondary"}
                icon="chevron-down"
                iconPosition="end"
                disabled={!connectReady}
                aria-expanded={connectReady && channelOpen}
                aria-haspopup="menu"
                onClick={onToggleChannel}
              >
                {channel ?? "Connect channel"}
              </Button>
              {connectReady && channelOpen ? (
                <ul className="channel-menu" role="menu">
                  {channels.map((item) => (
                    <li key={item.name}>
                      <button type="button" role="menuitem" onClick={() => onSelectChannel(item.name)}>
                        <span className="channel-menu__mark">
                          {item.logo ? (
                            <img src={item.logo} alt="" />
                          ) : item.icon ? (
                            <Icon name={item.icon} size={16} />
                          ) : null}
                        </span>
                        {item.name}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          }
        />
        <SetupCard
          step={3}
          state={cardState(3, completedStep)}
          title="Turn on AI replies"
          description="Needs an agent and a channel first."
          action={
            <Button disabled={completedStep !== 2} onClick={onEnableReplies}>
              Enable AI replies
            </Button>
          }
        />
      </div>
    </section>
  );
}
