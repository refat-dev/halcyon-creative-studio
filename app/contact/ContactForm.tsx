"use client";
/** Project inquiry form: multi-select service chips, budget chips, per-field errors from the API. */
import { useState } from "react";
const SERVICES = ["Brand identity", "Digital product", "Websites", "Motion & content"];
const BUDGETS = ["< €25k", "€25–50k", "€50–100k", "€100k+"];

export default function ContactForm() {
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const [bad, setBad] = useState<Record<string, boolean>>({});
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setState("loading");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, services, budget }) });
      const j = await res.json();
      if (!res.ok) { setBad(j.fields || {}); throw new Error(j.error); }
      setState("ok"); setMsg(j.message);
    } catch (err) { setState("err"); setMsg((err as Error).message); }
  }
  if (state === "ok") return <div className="sent" role="status"><h2 className="h2">Message received ✳</h2><p className="lead">{msg}</p></div>;
  const toggle = (s: string) => setServices((x) => (x.includes(s) ? x.filter((y) => y !== s) : [...x, s]));
  return (
    <form className="form" onSubmit={submit} noValidate>
      <fieldset className={bad.services ? "bad" : ""}><legend>I'm interested in…</legend><div className="chips">{SERVICES.map((s) => <button type="button" key={s} aria-pressed={services.includes(s)} className={services.includes(s) ? "on" : ""} onClick={() => toggle(s)}>{s}</button>)}</div></fieldset>
      <div className="two">
        <label className={bad.name ? "bad" : ""}>Name *<input name="name" autoComplete="name" /></label>
        <label className={bad.email ? "bad" : ""}>Email *<input name="email" type="email" autoComplete="email" /></label>
      </div>
      <label>Company<input name="company" autoComplete="organization" /></label>
      <fieldset className={bad.budget ? "bad" : ""}><legend>Budget *</legend><div className="chips">{BUDGETS.map((b) => <button type="button" key={b} aria-pressed={budget === b} className={budget === b ? "on" : ""} onClick={() => setBudget(b)}>{b}</button>)}</div></fieldset>
      <label className={bad.message ? "bad" : ""}>Project details * <small>(20+ characters)</small><textarea name="message" rows={5} /></label>
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden />
      <button className="pill pill-dark pill-lg" disabled={state === "loading"} data-magnetic>{state === "loading" ? "Sending…" : "Send inquiry →"}</button>
      <p className="err" role="alert">{state === "err" ? msg : ""}</p>
    </form>
  );
}
