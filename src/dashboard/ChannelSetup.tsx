import messengerLogo from "../assets/channels/messenger.svg";
import whatsappLogo from "../assets/channels/whatsapp.svg";
import { Button } from "../components/Button/Button";
import "./ChannelSetup.css";

const pages = {
  whatsapp: {
    name: "WhatsApp",
    logo: whatsappLogo,
    summary: "Sell, support, and win back customers on the app they check all day",
    action: "Connect WhatsApp",
    lede: "Connect your business number once. Every conversation lands in your Spur inbox, ready for your team and your AI agent.",
    points: [
      "Answer customers instantly with your AI agent",
      "Recover abandoned carts with a checkout link",
      "Send launches and order updates on WhatsApp",
      "Turn ads into a chat, without a landing page",
    ],
  },
  facebook: {
    name: "Facebook",
    logo: messengerLogo,
    summary: "Answer Messenger, automate comments, and sell from your Page",
    action: "Connect Facebook",
    lede: "Connect your Page once. Comments and Messenger threads land in your Spur inbox, ready for your team and your AI agent.",
    points: [
      "Turn post and ad comments into conversations",
      "Answer Messenger chats with your AI agent",
      "Follow up with people who messaged your Page",
      "Keep Facebook in the same inbox as your other channels",
    ],
  },
} as const;

type ChannelSetupProps = {
  id: keyof typeof pages;
  connected: boolean;
  onConnect: () => void;
};

export function ChannelSetup({ id, connected, onConnect }: ChannelSetupProps) {
  const page = pages[id];

  return (
    <section className="channel-setup" aria-labelledby="channel-setup-title">
      <header className="channel-setup__head">
        <span className="channel-setup__logo">
          <img src={page.logo} alt="" />
        </span>
        <div className="channel-setup__copy">
          <h1 id="channel-setup-title">{page.name}</h1>
          <p>{page.summary}</p>
        </div>
        {connected ? (
          <span className="channel-setup__connected">Connected</span>
        ) : (
          <Button onClick={onConnect}>{page.action}</Button>
        )}
      </header>
      <p className="channel-setup__lede">{page.lede}</p>
      <h2>What you can do</h2>
      <ul>
        {page.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
  );
}
