import "./Step.css";

type StepProps = {
  value: number;
  state?: "current" | "upcoming" | "done";
};

export function Step({ value, state = "upcoming" }: StepProps) {
  const done = state === "done";

  return (
    <span className={`step step--${state}`} aria-label={done ? `Step ${value}, done` : `Step ${value}`}>
      {done ? (
        <svg className="step__mark" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M3.4 8.2 6.5 11.2 12.6 4.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        value
      )}
    </span>
  );
}
