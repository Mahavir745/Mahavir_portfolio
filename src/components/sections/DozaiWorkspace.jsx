import { useState } from "react";
import { AlertTriangle, Check, ClipboardCheck, MessageCircle, Phone, Power, ScrollText, ShieldCheck, Zap } from "lucide-react";
import { useStep } from "./ProductViews";

const card = "rounded-xl border border-[#D4E3E8] bg-[#FFFFFF] shadow-xs";
const label = "text-[10px] font-semibold uppercase tracking-widest";
const pop = (on) => `transition-[opacity,transform] duration-500 ${on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`;

function Pill({ tone, children }) {
  const tones = {
    green: "bg-[#E1F5EC] text-[#14663F]",
    amber: "bg-[#FBEFD5] text-[#8A5A00]",
    blue: "bg-[#E3F2FA] text-[#0B5E80]",
    grey: "bg-[#EEF3F5] text-[#294D61]",
  };
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${tones[tone]}`}>{children}</span>;
}

/* Set up: shape the mission once */
function MissionView() {
  const step = useStep(4, 900, 300);
  const checks = ["Goal and evidence defined", "Wording approved by your team", "Rules and limits set", "Apps switched on for this mission"];
  return (
    <div className="space-y-3 p-4 sm:p-5">
      <div className={`${card} p-4`}>
        <div className="flex items-center justify-between gap-2">
          <p className={`${label} text-[#0F969C]`}>Mission 01 · Follow-up</p>
          <Pill tone={step >= 4 ? "green" : "grey"}>{step >= 4 ? "Ready to run" : "Readiness check"}</Pill>
        </div>
        <p className="mt-1.5 text-sm font-bold leading-snug text-[#05161A]">Confirm each participant&rsquo;s current status, with evidence.</p>
        <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
          {checks.map((c, i) => (
            <li key={c} className="flex items-center gap-2 rounded-lg bg-[#F4F8F9] px-3 py-2 text-xs font-medium text-[#05161A]">
              <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${step > i ? "bg-[#14A06A] text-[#FFFFFF]" : "bg-[#D4E3E8]"}`}>
                {step > i && <Check className="h-2.5 w-2.5" aria-hidden="true" />}
              </span>
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className={`${card} p-3.5`}>
          <p className={`${label} text-[#294D61]`}>Channels and apps</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[["WhatsApp", MessageCircle], ["Phone via Zolabs", Phone], ["Zoho CRM", ClipboardCheck]].map(([t, Icon]) => (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-md border border-[#D4E3E8] bg-[#F4F8F9] px-2 py-1 text-[11px] font-medium text-[#072E33]">
                <Icon className="h-3 w-3 text-[#0C7075]" aria-hidden="true" />
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className={`${card} p-3.5`}>
          <p className={`${label} text-[#294D61]`}>Ground rules</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["3 attempts", "9:30 am to 6 pm", "Calls need approval"].map((t) => (
              <span key={t} className="rounded-md bg-[#E6F1F2] px-2 py-1 text-[11px] font-semibold text-[#0C7075]">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Run: every person gets a case */
const CASES = [
  ["C-1018", "WhatsApp", "Confirmed", "Done"],
  ["C-1019", "WhatsApp", "Confirmed", "Done"],
  ["C-1020", "Phone", "Contacted", "Waiting for reply"],
  ["C-1021", "WhatsApp", "Confirmed", "Done"],
  ["C-1022", "WhatsApp", "Needs a person", "Review conflict"],
];

function RunView() {
  const step = useStep(CASES.length, 700, 300);
  const state = (i) => (step > i ? CASES[i][2] : step === i ? "Contacting" : "Queued");
  const tone = { Confirmed: "green", Contacted: "blue", Contacting: "blue", "Needs a person": "amber", Queued: "grey" };
  const count = (s) => CASES.filter((_, i) => step > i && CASES[i][2] === s).length;
  return (
    <div className="space-y-3 p-4 sm:p-5">
      <div className="grid grid-cols-3 gap-2">
        {[["Contacted", step, "text-[#0B5E80]"], ["Confirmed", count("Confirmed"), "text-[#14663F]"], ["Needs a person", count("Needs a person"), "text-[#8A5A00]"]].map(([l, n, c]) => (
          <div key={l} className={`${card} px-3 py-2.5`}>
            <p className={`text-xl font-bold leading-none ${c}`}>{n}</p>
            <p className="mt-1 text-[10px] font-medium text-[#294D61]">{l}</p>
          </div>
        ))}
      </div>
      <div className={`${card} overflow-hidden`}>
        <div className="grid grid-cols-[70px_1fr_auto] gap-3 border-b border-[#E6EEF1] bg-[#F4F8F9] px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-[#294D61] sm:grid-cols-[80px_90px_1fr_auto]">
          <span>Case</span><span className="hidden sm:block">Channel</span><span>Next step</span><span>Status</span>
        </div>
        {CASES.map((c, i) => (
          <div key={c[0]} className={`grid grid-cols-[70px_1fr_auto] items-center gap-3 border-b border-[#E6EEF1] px-3 py-2 text-xs last:border-0 sm:grid-cols-[80px_90px_1fr_auto] ${pop(step >= i)}`}>
            <span className="font-mono font-semibold text-[#05161A]">{c[0]}</span>
            <span className="hidden text-[#294D61] sm:block">{c[1]}</span>
            <span className="text-[#294D61]">{step > i ? c[3] : "In batch"}</span>
            <Pill tone={tone[state(i)]}>{state(i)}</Pill>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-[#294D61]">Messages go out in small batches, inside contact hours. Pause, resume or send now.</p>
    </div>
  );
}

/* Decide: people decide what matters */
function DecideView() {
  const step = useStep(4, 1100, 300);
  return (
    <div className="space-y-3 p-4 sm:p-5">
      <div className={`${card} p-4`}>
        <div className="flex items-center justify-between gap-2">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8A5A00]">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> C-1022 needs a person
          </p>
          <Pill tone="amber">Reply doesn&rsquo;t match records</Pill>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className={`rounded-lg bg-[#F4F8F9] p-3 ${pop(step >= 1)}`}>
            <p className={`${label} text-[#294D61]`}>Your record</p>
            <p className="mt-1 text-xs font-semibold text-[#05161A]">Employer: Northfield Stores</p>
          </div>
          <div className={`rounded-lg bg-[#FBEFD5] p-3 ${pop(step >= 1)}`}>
            <p className={`${label} text-[#8A5A00]`}>Their reply</p>
            <p className="mt-1 text-xs font-semibold text-[#05161A]">Employer: Hillcrest Retail</p>
          </div>
        </div>
        <div className={`mt-3 ${pop(step >= 2)}`}>
          <div className="flex items-center justify-between text-[11px] font-medium text-[#294D61]">
            <span>Match confidence</span><span>Below your bar</span>
          </div>
          <div className="relative mt-1 h-2 rounded-full bg-[#E6EEF1]">
            <span className="block h-full rounded-full bg-[#D9822B] transition-[width] duration-1000" style={{ width: step >= 2 ? "68%" : "0%" }} />
            <span aria-hidden="true" className="absolute -top-1 h-4 w-0.5 bg-[#05161A]" style={{ left: "85%" }} />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {["Approve", "Decline", "Ask again"].map((b, i) => (
            <span key={b} className={`rounded-md border px-3 py-1.5 text-[11px] font-semibold ${i === 0 && step >= 3 ? "border-[#0C7075] bg-[#0C7075] text-[#FFFFFF]" : "border-[#D4E3E8] bg-[#FFFFFF] text-[#072E33]"} transition-colors duration-500`}>{b}</span>
          ))}
          <span className={`inline-flex items-center gap-1 text-[11px] font-semibold text-[#14663F] ${pop(step >= 4)}`}>
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Decision recorded with a reason
          </span>
        </div>
      </div>
      <p className="text-[11px] text-[#294D61]">Conflicts and low confidence come to your team with both sides. The agent never closes a conflicting case on its own.</p>
    </div>
  );
}

/* Prove: show how each outcome was reached */
const LOG = [
  ["09:00:02", "system", "Run started inside contact hours"],
  ["09:00:09", "agent", "Sent approved template"],
  ["09:02:41", "agent", "Matched reply to record"],
  ["09:03:10", "person", "Reviewer approved case C-1022"],
];

function ProveView() {
  const step = useStep(LOG.length + 1, 800, 300);
  const [killed, setKilled] = useState(false);
  const who = { system: "#6DA5C0", agent: "#6DD5D9", person: "#F2B84B" };
  return (
    <div className="grid gap-3 p-4 sm:p-5 md:grid-cols-[1.35fr_1fr]">
      <div className="rounded-xl bg-[#05161A] p-4">
        <p className="mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#6DD5D9]">
          <ScrollText className="h-3 w-3" aria-hidden="true" /> Audit trail
        </p>
        <div className="font-mono text-[11px] leading-relaxed">
          {LOG.map(([t, w, text], i) => (
            <p key={t} className={`flex items-start gap-2.5 py-1 text-[#FFFFFF]/90 ${pop(step > i)}`}>
              <span className="shrink-0 text-[#FFFFFF]/45">{t}</span>
              <span className="shrink-0 rounded px-1 text-[9px] font-bold uppercase" style={{ background: `${who[w]}33`, color: who[w] }}>{w}</span>
              <span>{text}</span>
            </p>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <div className={`${card} p-3.5`}>
          <p className={`${label} text-[#294D61]`}>Controls</p>
          <ul className="mt-2 space-y-1.5 text-[11px]">
            {[["Send approved template", "Automatic", "green"], ["Place a phone call", "A person approves", "amber"]].map(([a, m, t]) => (
              <li key={a} className="flex items-center justify-between gap-2">
                <span className="font-medium text-[#05161A]">{a}</span>
                <Pill tone={t}>{m}</Pill>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => setKilled((k) => !k)}
          aria-pressed={killed}
          className={`flex w-full items-center justify-between gap-2 rounded-xl border p-3.5 text-left transition-colors duration-300 ${killed ? "border-[#C0392B] bg-[#FBE9E6]" : "border-[#D4E3E8] bg-[#FFFFFF] hover:border-[#6DA5C0]"}`}
        >
          <span className="flex items-center gap-2">
            <Power className={`h-4 w-4 ${killed ? "text-[#C0392B]" : "text-[#0C7075]"}`} aria-hidden="true" />
            <span>
              <span className="block text-xs font-bold text-[#05161A]">Kill switch</span>
              <span className="block text-[10px] text-[#294D61]">{killed ? "Everything stopped. Replies still recorded." : "Stops every message, call and run"}</span>
            </span>
          </span>
          <Pill tone={killed ? "amber" : "green"}>{killed ? "Stopped" : "Running"}</Pill>
        </button>
      </div>
    </div>
  );
}

const TABS = [
  { id: "setup", label: "Set up", Icon: ClipboardCheck, View: MissionView },
  { id: "run", label: "Run", Icon: Zap, View: RunView },
  { id: "decide", label: "Decide", Icon: AlertTriangle, View: DecideView },
  { id: "prove", label: "Prove", Icon: ShieldCheck, View: ProveView },
];

const AUTO_MS = 6500;

export default function DozaiWorkspace() {
  const [i, setI] = useState(0);
  const [manual, setManual] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const auto = !manual && !reduced;
  const { View } = TABS[i];

  return (
    <div id="dozai-stage" className="overflow-hidden rounded-2xl border border-[#FFFFFF]/20 bg-[#EAF1F4] shadow-lg">
      <div className="flex items-center gap-2 border-b border-[#D4E3E8] bg-[#FFFFFF] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="block h-2.5 w-2.5 rounded-full bg-[#E5B3A8]" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[#EBD79A]" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[#A8D9B8]" />
        </span>
        <span className="mx-auto text-[11px] font-semibold text-[#294D61]">DozAI · Workspace</span>
        <span className="rounded-full bg-[#F4F8F9] px-2 py-0.5 text-[10px] font-semibold text-[#294D61]">Interactive demo</span>
      </div>

      <div role="tablist" aria-label="DozAI workspace" className="grid grid-cols-4 border-b border-[#D4E3E8] bg-[#FFFFFF]">
        {TABS.map((t, idx) => {
          const selected = idx === i;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => {
                setI(idx);
                setManual(true);
              }}
              className={`relative flex items-center justify-center gap-1.5 px-2 py-3 text-xs font-semibold transition-colors duration-300 ${selected ? "text-[#0C7075]" : "text-[#294D61] hover:text-[#05161A]"}`}
            >
              <t.Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.label}</span>
              <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-0.5 ${selected ? "bg-[#D4E3E8]" : "bg-transparent"}`} />
              {selected && auto && (
                <span
                  key={idx}
                  aria-hidden="true"
                  onAnimationEnd={() => setI((cur) => (cur + 1) % TABS.length)}
                  className="progress-fill absolute inset-x-0 bottom-0 h-0.5 bg-[#0C7075]"
                  style={{ animationDuration: `${AUTO_MS}ms` }}
                />
              )}
              {selected && !auto && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0C7075]" />}
            </button>
          );
        })}
      </div>

      <div key={i} role="tabpanel" className="panel-in min-h-[360px]">
        <View />
      </div>
      <p className="border-t border-[#D4E3E8] bg-[#FFFFFF] px-4 py-2 text-[10px] font-medium text-[#294D61]/80">
        Sample workspace. Every case, name and number shown is made up.
      </p>
    </div>
  );
}
