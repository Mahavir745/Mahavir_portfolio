import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { CONTACT_INFO } from "../../data/portfolioData";
import Reveal from "./Reveal";
import Section from "./Section";

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement("textarea"), {
    value: text,
  });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

const SITE_KEY = __TURNSTILE_SITE_KEY__;
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

const GATE_TEXT = {
  idle: "Complete the check below to show my email and phone.",
  loading: "Checking...",
  failed: "The check failed. Please try again, or reach me on LinkedIn.",
  unavailable: "Contact details are unavailable right now. Please use LinkedIn.",
};

let scriptPromise;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  scriptPromise ??= new Promise((resolve, reject) => {
    const el = Object.assign(document.createElement("script"), { src: SCRIPT_SRC, async: true });
    el.onload = () => resolve(window.turnstile);
    el.onerror = () => reject(new Error("turnstile"));
    document.head.append(el);
  });
  return scriptPromise;
}

export default function ContactSection() {
  const [contact, setContact] = useState(null);
  const [gate, setGate] = useState(SITE_KEY ? "idle" : "unavailable");
  const widgetRef = useRef(null);

  useEffect(() => {
    if (!SITE_KEY) return undefined;
    let widgetId;
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !widgetRef.current) return;
        widgetId = turnstile.render(widgetRef.current, {
          sitekey: SITE_KEY,
          theme: "dark",
          callback: async (token) => {
            setGate("loading");
            try {
              const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token }),
              });
              if (!res.ok) throw new Error(String(res.status));
              setContact(await res.json());
            } catch {
              setGate("failed");
              turnstile.reset(widgetId);
            }
          },
          "error-callback": () => setGate("failed"),
          "expired-callback": () => setGate("idle"),
        });
      })
      .catch(() => setGate("unavailable"));
    return () => {
      cancelled = true;
      if (widgetId !== undefined) window.turnstile?.remove(widgetId);
    };
  }, []);

  const [copyState, setCopyState] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const timerRef = useRef(null);
  const lastAnnouncementRef = useRef("");

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const announceStatus = (nextState, rawMessage) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    let announcement = rawMessage;
    if (announcement === lastAnnouncementRef.current) {
      announcement += "\u00A0";
    }
    lastAnnouncementRef.current = announcement;

    setCopyState(nextState);
    setStatusMessage("");
    requestAnimationFrame(() => {
      setStatusMessage(announcement);
    });

    timerRef.current = setTimeout(() => {
      setCopyState("idle");
      setStatusMessage("");
    }, 2000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      announceStatus("copied", "Copied");
    } catch {
      if (legacyCopy(contact.email)) {
        announceStatus("copied", "Copied");
      } else {
        announceStatus("failed", "Copy failed");
      }
    }
  };

  const row =
    "flex items-center gap-3 rounded-lg border border-[#FFFFFF]/10 bg-[#FFFFFF]/5 px-3.5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/12";
  const tile = "flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#FFFFFF]/12 text-[#6DD5D9]";

  return (
    <Section id="contact" labelledBy="contact-heading">
      <Reveal>
        <div className="grid overflow-hidden rounded-2xl bg-gradient-to-br from-[#05161A] via-[#072E33] to-[#0C7075] shadow-md md:grid-cols-[1fr_300px]">
          <div className="space-y-5 p-6 sm:p-8">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6DD5D9]">Contact</p>
              <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-[#FFFFFF] sm:text-3xl">
                Get in Touch
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#FFFFFF]/75">
                Open to Zoho Creator, Catalyst, full-stack and AI engineering roles and collaborations.
              </p>
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-2">
              {!contact && (
                <li className="flex flex-col gap-3 rounded-lg border border-[#FFFFFF]/10 bg-[#FFFFFF]/5 p-4 sm:col-span-2 sm:flex-row sm:items-center">
                  <span className={tile}><ShieldCheck className="h-4 w-4" aria-hidden="true" /></span>
                  <p role="status" aria-live="polite" className="flex-1 text-sm leading-relaxed text-[#FFFFFF]/80">
                    {GATE_TEXT[gate] ?? GATE_TEXT.idle}
                  </p>
                  {gate !== "unavailable" && <div ref={widgetRef} className="min-h-[65px] shrink-0" />}
                </li>
              )}
              {contact && (<>
              <li className="flex items-stretch gap-2 sm:col-span-2">
                <a href={`mailto:${contact.email}`} className={`${row} min-w-0 flex-1`}>
                  <span className={tile}><Mail className="h-4 w-4" aria-hidden="true" /></span>
                  <span className="truncate">{contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#FFFFFF]/25 px-3 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/12"
                >
                  {copyState === "copied" ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{copyState === "copied" ? "Copied" : copyState === "failed" ? "Failed" : "Copy"}</span>
                </button>
                <span role="status" aria-live="polite" className="sr-only">{statusMessage}</span>
              </li>
              <li>
                <a href={contact.phoneHref} className={row}>
                  <span className={tile}><Phone className="h-4 w-4" aria-hidden="true" /></span>
                  <span>{contact.phone}</span>
                </a>
              </li>
              </>)}
              <li className={`${row} hover:bg-[#FFFFFF]/5`}>
                <span className={tile}><MapPin className="h-4 w-4" aria-hidden="true" /></span>
                <span>{CONTACT_INFO.location}</span>
              </li>
              <li>
                <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className={row}>
                  <span className={tile}><Linkedin className="h-4 w-4" aria-hidden="true" /></span>
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer" className={row}>
                  <span className={tile}><Github className="h-4 w-4" aria-hidden="true" /></span>
                  <span>GitHub</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="relative hidden min-h-[280px] md:block">
            <img src="/mahavir-hero.jpg" alt="Mahavir Kumar Mahato" className="absolute inset-0 h-full w-full object-cover object-[center_20%]" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#05161A]/80 via-transparent to-[#072E33]/40" />
            <p className="absolute inset-x-0 bottom-0 p-4 text-xs font-semibold text-[#FFFFFF]">
              Jharkhand &rarr; Coimbatore
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
