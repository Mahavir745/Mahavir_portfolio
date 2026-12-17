import { useEffect, useState } from "react";
import {
  Check,
  FileSearch,
  Globe2,
  Lock,
  MessageCircle,
  PenLine,
  Phone,
  PhoneCall,
  Play,
  Radio,
  ShieldCheck,
  Smartphone,
  UserRound,
} from "lucide-react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts 0..max, one step per `ms`, then holds on max. Reduced motion jumps to the end. */
export function useStep(max, ms = 1200, delay = 500) {
  const [step, setStep] = useState(() => (prefersReducedMotion() ? max : 0));
  useEffect(() => {
    if (prefersReducedMotion()) {
      setStep(max);
      return undefined;
    }
    setStep(0);
    let interval;
    let i = 0;
    const start = setTimeout(() => {
      i = 1;
      setStep(1);
      interval = setInterval(() => {
        i += 1;
        if (i > max) {
          clearInterval(interval);
          return;
        }
        setStep(i);
      }, ms);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [max, ms, delay]);
  return step;
}

const wrap = "flex h-full w-full min-h-[360px] flex-col p-4 sm:p-5";
const wrapGrid = "grid h-full w-full min-h-[360px] content-start p-4 sm:p-5";
const tag = "text-[10px] font-semibold uppercase tracking-widest";
const card = "rounded-xl border border-[#D4E3E8] bg-[#FFFFFF] shadow-xs";
const pop = (on) => `transition-[opacity,transform] duration-500 ${on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`;

function Sample({ children = "Illustrative UI with synthetic data" }) {
  return <p className="mt-3 text-[10px] font-medium text-[#294D61]/70">{children}</p>;
}

function Wave({ count = 22, active = true, tone = "#0C7075" }) {
  const hs = [0.4, 0.8, 0.55, 1, 0.65, 0.9, 0.5, 0.75, 0.45, 0.85, 0.6];
  return (
    <span className="flex h-8 items-center gap-[3px]" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`block w-[3px] rounded-full ${active ? "wave-bar" : ""}`}
          style={{ height: `${hs[i % hs.length] * 28}px`, background: tone, animationDelay: `${i * 0.07}s`, opacity: active ? 1 : 0.35 }}
        />
      ))}
    </span>
  );
}

/* ---------------------------- ZoLabs ---------------------------- */

const STAGES = [
  { k: "Design", Icon: PenLine, t: "Build the interview guide with us, or import yours from Word or XLSForm." },
  { k: "Pilot", Icon: Radio, t: "A small sample is called first. Hear every call and approve changes." },
  { k: "Field", Icon: PhoneCall, t: "Zolabs calls the full list, follows up unanswered numbers and probes with approved follow-ups." },
  { k: "Evidence", Icon: FileSearch, t: "Themes are coded and reviewed by a researcher. Each opens to its quotes and recordings." },
];

export function LifecycleView() {
  const step = useStep(3, 1700, 300);
  const stage = STAGES[step];
  return (
    <div className={wrap}>
      <p className={`${tag} text-[#0F969C]`}>A study, end to end</p>
      <ol className="mt-4 flex items-start">
        {STAGES.map(({ k, Icon }, i) => (
          <li key={k} className="relative flex flex-1 flex-col items-center gap-2 text-center">
            {i > 0 && (
              <span aria-hidden="true" className="absolute right-1/2 top-5 h-0.5 w-full bg-[#D4E3E8]">
                <span className="block h-full bg-[#0C7075] transition-[width] duration-700" style={{ width: i <= step ? "100%" : "0%" }} />
              </span>
            )}
            <span
              className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                i <= step ? "border-[#0C7075] bg-[#0C7075] text-[#FFFFFF]" : "border-[#D4E3E8] bg-[#FFFFFF] text-[#6DA5C0]"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className={`text-xs font-semibold ${i === step ? "text-[#05161A]" : "text-[#294D61]"}`}>{k}</span>
          </li>
        ))}
      </ol>

      <div key={step} className={`panel-in mt-5 flex-1 ${card} p-4`}>
        <p className="text-sm font-bold text-[#05161A]">{String(step + 1).padStart(2, "0")} · {stage.k}</p>
        <p className="mt-1 text-xs leading-relaxed text-[#294D61]">{stage.t}</p>
        <div className="mt-3">
          {step === 0 && (
            <div className="space-y-1.5">
              {["Q1  How did you hear about the programme?", "Q2  What changed for you afterwards?", "Q3  Probe: tell me more about that"].map((q) => (
                <div key={q} className="rounded-md bg-[#F4F8F9] px-3 py-1.5 text-[11px] font-medium text-[#072E33]">{q}</div>
              ))}
            </div>
          )}
          {step === 1 && (
            <div className="flex flex-wrap items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className="inline-flex items-center gap-1 rounded-full border border-[#D4E3E8] bg-[#F4F8F9] px-2.5 py-1 text-[11px] font-medium text-[#072E33]">
                  <Play className="h-3 w-3 text-[#0C7075]" aria-hidden="true" /> Call {n}
                </span>
              ))}
              <span className="rounded-full bg-[#E1F5EC] px-2.5 py-1 text-[11px] font-semibold text-[#14663F]">Changes approved</span>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-2">
              {[["Dialled", "100%"], ["Answered", "70%"], ["Finished", "52%"]].map(([l, w], i) => (
                <div key={l} className="flex items-center gap-3 text-[11px] font-medium text-[#294D61]">
                  <span className="w-16">{l}</span>
                  <span className="h-2 flex-1 rounded-full bg-[#E6EEF1]">
                    <span className="block h-full rounded-full bg-gradient-to-r from-[#0C7075] to-[#6DA5C0] transition-[width] duration-1000" style={{ width: w, transitionDelay: `${i * 150}ms` }} />
                  </span>
                </div>
              ))}
            </div>
          )}
          {step === 3 && (
            <div className="flex flex-wrap gap-2">
              {["Income improved", "Wants follow-up support", "More confidence at work"].map((th) => (
                <span key={th} className="rounded-md border border-[#BFE0E3] bg-[#E6F1F2] px-2.5 py-1 text-[11px] font-semibold text-[#0C7075]">{th}</span>
              ))}
            </div>
          )}
        </div>
      </div>
      <Sample />
    </div>
  );
}

const LINES = [
  { who: "ai", text: "Hello, this is the Zolabs interviewer. May I record this call for a research study?" },
  { who: "resp", text: "Yes, you can." },
  { who: "ai", text: "Thank you. How did the training help your work?" },
  { who: "resp", text: "I started my own tailoring shop after it." },
];

export function LiveInterviewView() {
  const step = useStep(LINES.length, 1500, 400);
  const seconds = 6 + step * 9;
  return (
    <div className={`${wrapGrid} gap-4 md:grid-cols-[1.5fr_1fr]`}>
      <div className={`${card} flex flex-col p-4`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-[#05161A]">
            <span className="relative flex h-2 w-2">
              <span className="ring-pulse absolute inline-flex h-full w-full rounded-full bg-[#14A06A]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#14A06A]" />
            </span>
            Live interview
          </span>
          <span className="font-mono text-[11px] text-[#294D61]">00:{String(seconds).padStart(2, "0")}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["Hindi", "Tamil", "English", "+8 more"].map((l, i) => (
            <span key={l} className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${i === 2 ? "bg-[#0C7075] text-[#FFFFFF]" : "bg-[#F4F8F9] text-[#294D61]"}`}>{l}</span>
          ))}
        </div>
        <ul className="mt-3 flex flex-1 flex-col gap-2">
          {LINES.map((l, i) => (
            <li key={i} className={`max-w-[88%] rounded-xl px-3 py-1.5 text-xs leading-relaxed ${pop(step > i)} ${
              l.who === "ai" ? "self-start bg-[#E6F1F2] text-[#05161A]" : "self-end bg-[#072E33] text-[#FFFFFF]"
            }`}>
              <span className="mb-0.5 block text-[9px] font-semibold uppercase tracking-widest opacity-60">{l.who === "ai" ? "AI interviewer" : "Respondent"}</span>
              {l.text}
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center gap-2 border-t border-[#E6EEF1] pt-3 text-[11px] text-[#294D61]">
          <Wave count={26} active={step < LINES.length} /> {step < LINES.length ? "Listening" : "Call complete"}
        </div>
      </div>

      <div className={`${card} p-4`}>
        <p className={`${tag} text-[#0F969C]`}>Captured live</p>
        <dl className="mt-3 space-y-2.5 text-xs">
          {[
            ["Consent", "Spoken consent given", 2],
            ["Language", "English (can switch mid-call)", 2],
            ["Occupation", "Tailoring", 4],
          ].map(([k, v, at]) => (
            <div key={k} className={`rounded-lg bg-[#F4F8F9] px-3 py-2 ${pop(step >= at)}`}>
              <dt className="text-[10px] font-semibold uppercase tracking-widest text-[#294D61]">{k}</dt>
              <dd className="mt-0.5 flex items-center gap-1.5 font-semibold text-[#05161A]">
                <Check className="h-3 w-3 text-[#14A06A]" aria-hidden="true" /> {v}
              </dd>
            </div>
          ))}
        </dl>
        <Sample>Sample data: a synthetic respondent.</Sample>
      </div>
    </div>
  );
}

export function EvidenceView() {
  const step = useStep(3, 1500, 400);
  return (
    <div className={wrap}>
      <p className={`${tag} text-[#0F969C]`}>No finding without a voice behind it</p>
      <div className="mt-4 grid flex-1 items-stretch gap-3 md:grid-cols-3">
        <div className={`${card} p-3`}>
          <p className={`${tag} text-[#294D61]`}>1 · Theme</p>
          <ul className="mt-2 space-y-1.5">
            {["Income improved", "Wants follow-up support", "More confidence at work"].map((t, i) => (
              <li key={t} className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors duration-500 ${i === 0 && step >= 1 ? "bg-[#0C7075] text-[#FFFFFF]" : "bg-[#F4F8F9] text-[#072E33]"}`}>{t}</li>
            ))}
          </ul>
        </div>
        <div className={`${card} p-3 ${pop(step >= 2)}`}>
          <p className={`${tag} text-[#294D61]`}>2 · Quote</p>
          <blockquote className="mt-2 border-l-2 border-[#0C7075] pl-3 text-xs italic leading-relaxed text-[#05161A]">
            &ldquo;After the course I could take bigger orders.&rdquo;
          </blockquote>
          <p className="mt-2 text-[10px] font-medium text-[#294D61]">Respondent · tailoring</p>
        </div>
        <div className={`${card} p-3 ${pop(step >= 3)}`}>
          <p className={`${tag} text-[#294D61]`}>3 · Recording</p>
          <div className="mt-2 flex items-center gap-2 rounded-lg bg-[#072E33] px-3 py-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-[#072E33]"><Play className="h-3 w-3" aria-hidden="true" /></span>
            <Wave count={14} tone="#6DD5D9" active={step >= 3} />
          </div>
          <p className="mt-2 text-[10px] font-medium text-[#294D61]">Click any finding, hear the answer.</p>
        </div>
      </div>
      <Sample />
    </div>
  );
}

export function ReachView() {
  const step = useStep(3, 900, 300);
  const rows = [["Dialled", "100%", "Who you called"], ["Answered", "72%", "Who picked up"], ["Finished", "54%", "Who completed the interview"]];
  return (
    <div className={wrap}>
      <p className={`${tag} text-[#0F969C]`}>Reach report</p>
      <div className={`${card} mt-4 flex-1 space-y-4 p-4`}>
        {rows.map(([l, w, d], i) => (
          <div key={l}>
            <div className="mb-1 flex items-baseline justify-between text-xs">
              <span className="font-bold text-[#05161A]">{l}</span>
              <span className="text-[11px] text-[#294D61]">{d}</span>
            </div>
            <span className="block h-3 rounded-full bg-[#E6EEF1]">
              <span className="block h-full rounded-full bg-gradient-to-r from-[#0C7075] to-[#6DA5C0] transition-[width] duration-1000" style={{ width: step > i ? w : "0%" }} />
            </span>
          </div>
        ))}
      </div>
      <div className={`${card} mt-3 flex flex-wrap items-center gap-2 p-4 ${pop(step >= 3)}`}>
        <Globe2 className="h-4 w-4 text-[#0C7075]" aria-hidden="true" />
        <span className="text-xs font-bold text-[#05161A]">11 interview languages</span>
        {["Hindi", "Tamil", "English", "+8 more"].map((l) => (
          <span key={l} className="rounded-full bg-[#F4F8F9] px-2 py-0.5 text-[10px] font-semibold text-[#294D61]">{l}</span>
        ))}
      </div>
      <Sample>Illustrative shape of the report, not real results.</Sample>
    </div>
  );
}

/* ----------------------- Enterprise follow-up ----------------------- */

export function ChannelsView() {
  const step = useStep(6, 900, 300);
  return (
    <div className={wrap}>
      <p className={`${tag} text-[#0F969C]`}>One agent, three channels</p>
      <div className="mt-4 grid flex-1 gap-3 md:grid-cols-3">
        <div className={`${card} p-3`}>
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#05161A]"><MessageCircle className="h-3.5 w-3.5 text-[#14A06A]" aria-hidden="true" /> WhatsApp</p>
          <div className="mt-2 space-y-1.5 text-[11px]">
            <p className={`max-w-[90%] rounded-lg bg-[#E6F1F2] px-2.5 py-1.5 ${pop(step >= 1)}`}>Hi! A quick follow-up. Could you confirm your update?</p>
            <p className={`ml-auto max-w-[70%] rounded-lg bg-[#072E33] px-2.5 py-1.5 text-[#FFFFFF] ${pop(step >= 2)}`}>Yes, confirmed.</p>
          </div>
        </div>
        <div className={`${card} p-3`}>
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#05161A]"><Smartphone className="h-3.5 w-3.5 text-[#0C7075]" aria-hidden="true" /> SMS web-link</p>
          <div className="mt-2 space-y-1.5 text-[11px]">
            <p className={`max-w-[90%] rounded-lg bg-[#E6F1F2] px-2.5 py-1.5 ${pop(step >= 3)}`}>Please fill this short form: <span className="font-semibold text-[#0C7075] underline">open link</span></p>
            <p className={`inline-flex items-center gap-1 rounded-full bg-[#E1F5EC] px-2.5 py-1 font-semibold text-[#14663F] ${pop(step >= 4)}`}><Check className="h-3 w-3" aria-hidden="true" /> Form submitted</p>
          </div>
        </div>
        <div className={`${card} p-3`}>
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#05161A]"><Phone className="h-3.5 w-3.5 text-[#0C7075]" aria-hidden="true" /> Voice call</p>
          <div className={`mt-2 rounded-lg bg-[#072E33] px-3 py-2.5 ${pop(step >= 5)}`}>
            <Wave count={14} tone="#6DD5D9" active={step < 6} />
          </div>
          <p className={`mt-2 inline-flex items-center gap-1 rounded-full bg-[#E1F5EC] px-2.5 py-1 text-[11px] font-semibold text-[#14663F] ${pop(step >= 6)}`}><Check className="h-3 w-3" aria-hidden="true" /> Call completed</p>
        </div>
      </div>
      <Sample />
    </div>
  );
}

export function ScheduleView() {
  const step = useStep(3, 1300, 300);
  const items = [["Day 1", "WhatsApp message", MessageCircle], ["Day 3", "SMS web-link", Smartphone], ["Day 5", "Voice call", Phone]];
  return (
    <div className={wrap}>
      <p className={`${tag} text-[#0F969C]`}>Automated follow-up schedule</p>
      <ol className="mt-4 flex flex-1 flex-col gap-3">
        {items.map(([d, t, Icon], i) => (
          <li key={d} className={`${card} flex flex-1 items-center gap-3 p-3 transition-colors duration-500 ${step > i ? "border-[#0C7075]" : ""}`}>
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${step > i ? "bg-[#0C7075] text-[#FFFFFF]" : "bg-[#F4F8F9] text-[#6DA5C0]"}`}>
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#0F969C]">{d}</p>
              <p className="text-sm font-bold text-[#05161A]">{t}</p>
            </div>
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-500 ${step > i ? "bg-[#E1F5EC] text-[#14663F]" : "bg-[#F4F8F9] text-[#294D61]"}`}>
              {step > i ? "Sent" : "Scheduled"}
            </span>
          </li>
        ))}
      </ol>
      <Sample />
    </div>
  );
}

export function CaptureView() {
  const step = useStep(4, 1000, 300);
  const fields = [["Response", "Confirmed"], ["Channel", "WhatsApp"], ["Status", "Complete"]];
  return (
    <div className={`${wrapGrid} items-center gap-4 md:grid-cols-[1fr_auto_1fr]`}>
      <div className="space-y-2">
        <p className={`${tag} text-[#0F969C]`}>Replies come in</p>
        {["“Yes, confirmed.”", "Form submitted", "Call completed"].map((r, i) => (
          <p key={r} className={`${card} px-3 py-2 text-xs font-medium text-[#05161A] ${pop(step > i)}`}>{r}</p>
        ))}
      </div>
      <div className="flex flex-col items-center gap-1 text-[#0C7075]">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#072E33] text-[11px] font-bold text-[#FFFFFF]">AI</span>
        <span className="text-[10px] font-semibold uppercase tracking-widest">Parses</span>
      </div>
      <div className={`${card} p-4`}>
        <p className={`${tag} text-[#0F969C]`}>Structured record</p>
        <dl className="mt-3 space-y-2">
          {fields.map(([k, v], i) => (
            <div key={k} className={`flex items-center justify-between rounded-md bg-[#F4F8F9] px-3 py-1.5 text-xs ${pop(step > i + 1)}`}>
              <dt className="font-medium text-[#294D61]">{k}</dt>
              <dd className="font-bold text-[#05161A]">{v}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-3 text-[11px] font-semibold text-[#14663F] ${pop(step >= 4)}`}>Saved by a Zoho Catalyst workflow</p>
      </div>
      <div className="md:col-span-3"><Sample /></div>
    </div>
  );
}

/* --------------------------- ZolaShield --------------------------- */

export function ConsentView() {
  const step = useStep(4, 1000, 400);
  const purposes = ["Programme follow-up", "Research analysis", "Impact reporting"];
  return (
    <div className={wrap}>
      <p className={`${tag} text-[#0F969C]`}>Consent request</p>
      <div className={`${card} mt-4 flex-1 p-4`}>
        <p className="text-sm font-bold text-[#05161A]">May we use your data for these purposes?</p>
        <ul className="mt-3 space-y-2">
          {purposes.map((p, i) => (
            <li key={p} className="flex items-center justify-between rounded-lg bg-[#F4F8F9] px-3 py-2 text-xs font-medium text-[#05161A]">
              {p}
              <span aria-hidden="true" className={`relative h-5 w-9 rounded-full transition-colors duration-500 ${step > i ? "bg-[#0C7075]" : "bg-[#C9DCE3]"}`}>
                <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-[#FFFFFF] shadow-xs transition-[left] duration-500 ${step > i ? "left-[18px]" : "left-0.5"}`} />
              </span>
            </li>
          ))}
        </ul>
        <div className={`mt-4 inline-flex items-center gap-2 rounded-full bg-[#E1F5EC] px-3 py-1.5 text-xs font-bold text-[#14663F] ${pop(step >= 4)}`}>
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Consent recorded
        </div>
      </div>
      <Sample />
    </div>
  );
}

export function GuardrailsView() {
  const step = useStep(4, 900, 300);
  const rules = [
    [Check, "Consent is checked before any processing"],
    [Lock, "Data is used only for the stated purpose"],
    [UserRound, "Access follows the person's role"],
    [FileSearch, "Every action is logged"],
  ];
  return (
    <div className={wrap}>
      <p className={`${tag} text-[#0F969C]`}>Guardrails</p>
      <ul className="mt-4 flex flex-1 flex-col gap-2.5">
        {rules.map(([Icon, t], i) => (
          <li key={t} className={`${card} flex flex-1 items-center gap-3 p-3 transition-colors duration-500 ${step > i ? "border-[#14A06A]" : ""}`}>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${step > i ? "bg-[#14A06A] text-[#FFFFFF]" : "bg-[#F4F8F9] text-[#6DA5C0]"}`}>
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex-1 text-xs font-semibold text-[#05161A]">{t}</span>
            <span className={`text-[11px] font-semibold ${step > i ? "text-[#14663F]" : "text-[#294D61]/50"}`}>{step > i ? "Enforced" : "Pending"}</span>
          </li>
        ))}
      </ul>
      <Sample />
    </div>
  );
}

export function AuditView() {
  const step = useStep(5, 900, 300);
  const log = [
    ["09:00:02", "Consent requested", "#6DA5C0"],
    ["09:00:41", "Consent granted", "#14A06A"],
    ["09:03:17", "Data accessed · role: analyst", "#0C7075"],
    ["09:12:30", "Consent withdrawn", "#D9822B"],
    ["09:12:31", "Data removed from active use", "#14A06A"],
  ];
  return (
    <div className={wrap}>
      <p className={`${tag} text-[#0F969C]`}>Audit trail</p>
      <div className="mt-4 flex-1 rounded-xl bg-[#05161A] p-4 font-mono text-[11px] leading-relaxed">
        {log.map(([time, text, c], i) => (
          <p key={time} className={`flex items-center gap-3 py-1 text-[#FFFFFF]/90 ${pop(step > i)}`}>
            <span className="text-[#FFFFFF]/50">{time}</span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
            {text}
          </p>
        ))}
      </div>
      <Sample />
    </div>
  );
}
