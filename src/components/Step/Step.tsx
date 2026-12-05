import "./Step.css";

type StepProps = {
  value: number;
  state?: "current" | "upcoming";
};

export function Step({ value, state = "upcoming" }: StepProps) {
  return <span className={`step step--${state}`}>{value}</span>;
}
