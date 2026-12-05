import type { ReactNode } from "react";
import { Step } from "../Step/Step";
import "./SetupCard.css";

type SetupCardProps = {
  step: number;
  title: string;
  description: string;
  state?: "current" | "upcoming" | "done";
  action: ReactNode;
};

export function SetupCard({
  step,
  title,
  description,
  state = "upcoming",
  action,
}: SetupCardProps) {
  return (
    <article className="setup-card">
      <Step value={step} state={state} />
      <h3 className="setup-card__title">{title}</h3>
      <p className="setup-card__copy">{description}</p>
      <div className="setup-card__action">{action}</div>
    </article>
  );
}
