import { useEffect, useState } from "react";
import { Dashboard } from "./dashboard/Dashboard";
import { Foundations } from "./foundations/Foundations";

type View = "dashboard" | "foundations";

function viewFromLocation(): View {
  return new URLSearchParams(window.location.search).get("view") === "foundations"
    ? "foundations"
    : "dashboard";
}

export function App() {
  const [view, setView] = useState<View>(viewFromLocation);

  useEffect(() => {
    document.title = view === "foundations" ? "Spur — Foundations" : "Spur";
  }, [view]);

  useEffect(() => {
    function onPopState() {
      setView(viewFromLocation());
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function open(next: View) {
    const url = new URL(window.location.href);
    if (next === "foundations") url.searchParams.set("view", "foundations");
    else url.searchParams.delete("view");
    window.history.pushState({}, "", url);
    setView(next);
  }

  if (view === "foundations") {
    return <Foundations onBack={() => open("dashboard")} />;
  }

  return <Dashboard />;
}
