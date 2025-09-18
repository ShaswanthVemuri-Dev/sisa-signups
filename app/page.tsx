
"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SISA_IG = "mcmastersisa";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeSlide = {
  initial: { opacity: 0, y: 16, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: EASE } },
  exit: { opacity: 0, y: -12, filter: "blur(6px)", transition: { duration: 0.45, ease: EASE } },
};

const formContainer = {
  animate: { transition: { staggerChildren: 0.06, delayChildren: 0.06 } },
};

const formItem = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

export function buildIgUrl(username?: string) {
  // Normalize to avoid accidental trailing slashes
  const u = String(username || "").replace(/\/+$/, "");
  return `https://www.instagram.com/${u}/`;
}

function isNonEmpty(s: unknown): s is string {
  return typeof s === "string" && s.trim().length > 0;
}

export default function App() {
  const [stage, setStage] = useState<"form" | "thanks">("form");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [ig, setIg] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toRedirectRef = useRef<any>(null);

  function redirectToInstagram() {
    const webLink = buildIgUrl(SISA_IG);
    if (typeof window !== "undefined") {
      window.location.href = webLink;
    }
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!isNonEmpty(first) || !isNonEmpty(last) || !isNonEmpty(email)) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ first, last, email, ig })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to submit");
      setStage("thanks");
      toRedirectRef.current = setTimeout(() => redirectToInstagram(), 4000);
    } catch (err: any) {
      setErrorMsg(err?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    return () => {
      if (toRedirectRef.current) clearTimeout(toRedirectRef.current);
    };
  }, []);

  return (
    <div
      className="relative isolate min-h-screen w-full text-[#101010] bg-[#faf7ef] overflow-x-hidden"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, system-ui, sans-serif' }}
    >
      <PageTopGradient />
      <MarigoldTorans />
      <PeacockFeatherField />
      <TempleGopuram />

      <section className="relative min-h-[84vh] flex flex-col items-center justify-center px-4 pt-8 sm:pt-10">
        <KolamBackground />
        <div className="relative z-10 max-w-3xl sm:max-w-4xl w-full text-center px-2 sm:px-0">
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, scale: [1, 1.01, 1] }}
            transition={{ duration: 1.0, delay: 0.1, repeat: Infinity, repeatDelay: 3, ease: EASE }}
            className="text-[28px] sm:text-5xl font-extrabold tracking-tight leading-tight"
          >
            Welcome to <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-500 via-rose-400 to-indigo-500">SISA</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="mt-1 sm:mt-2 text-[11px] sm:text-sm tracking-[0.18em] text-[#3a3a3a]"
          >
            SOUTH INDIAN STUDENT ASSOCIATION
          </motion.p>

          <div className="mt-5 sm:mt-6 mb-1 sm:mb-2">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="text-xl sm:text-3xl font-bold mb-1 sm:mb-2 leading-snug"
            >
              Celebrating South Indian Culture
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.05, ease: EASE }}
              className="text-[#333] max-w-2xl sm:max-w-3xl mx-auto leading-relaxed"
            >
              We celebrate home, heritage, and community together. Join us for meetups, festivals, and food that feel like family.
            </motion.p>
          </div>

          <motion.div
            layout
            transition={{ layout: { duration: 0.45, ease: EASE } }}
            className="mt-5 sm:mt-6 mx-auto w-full max-w-[680px] rounded-3xl border border-[#e8e1d4] bg-white/75 backdrop-blur-xl p-5 sm:p-6 text-left shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
          >
            <AnimatePresence mode="wait">
              {stage === "form" && (
                <motion.div key="form" variants={fadeSlide} initial="initial" animate="animate" exit="exit">
                  <motion.form onSubmit={handleFormSubmit} className="space-y-3" variants={formContainer} initial="initial" animate="animate">
                    <motion.p className="font-semibold text-[#1d1d1f]" variants={formItem}>Hey!</motion.p>
                    <motion.p className="text-[#5f5f62]" variants={formItem}>
                      Tell us your name and <span className="font-medium">McMaster Email</span> so we can welcome you and keep you in the loop. If you’d like, share your Instagram handle too.
                    </motion.p>

                    {/* Honeypot */}
                    <input name="hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <motion.div variants={formItem}>
                        <input
                          id="first"
                          className="mt-1 w-full rounded-2xl border border-[#e8e1d4] bg-white px-3.5 py-2.5 outline-none focus:ring-4 focus:ring-[#ffd59e]/50 focus:border-[#ffd59e] transition-shadow"
                          placeholder="First Name"
                          value={first}
                          onChange={(e) => setFirst(e.target.value)}
                          required
                        />
                      </motion.div>
                      <motion.div variants={formItem}>
                        <input
                          id="last"
                          className="mt-1 w-full rounded-2xl border border-[#e8e1d4] bg-white px-3.5 py-2.5 outline-none focus:ring-4 focus:ring-[#ffd59e]/50 focus:border-[#ffd59e] transition-shadow"
                          placeholder="Last Name"
                          value={last}
                          onChange={(e) => setLast(e.target.value)}
                          required
                        />
                      </motion.div>
                    </div>

                    <motion.div variants={formItem}>
                      <input
                        id="email"
                        type="email"
                        className="mt-1 w-full rounded-2xl border border-[#e8e1d4] bg-white px-3.5 py-2.5 outline-none focus:ring-4 focus:ring-[#ffd59e]/50 focus:border-[#ffd59e] transition-shadow"
                        placeholder="YourMacId@mcmaster.ca"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </motion.div>

                    <motion.div variants={formItem}>
                      <input
                        id="ig"
                        className="mt-1 w-full rounded-2xl border border-[#e8e1d4] bg-white px-3.5 py-2.5 outline-none focus:ring-4 focus:ring-[#ffd59e]/40 focus:border-[#ffd59e] transition-shadow"
                        placeholder="Instagram Id"
                        value={ig}
                        onChange={(e) => setIg(e.target.value)}
                      />
                    </motion.div>

                    <div className="flex justify-end gap-2 pt-1">
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={submitting}
                        className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#f59e0b] to-[#b45309] text-white font-semibold shadow-[0_8px_20px_rgba(181,83,9,0.35)] disabled:opacity-60 disabled:cursor-not-allowed"
                        transition={{ duration: 0.2 }}
                      >
                        {submitting ? "Submitting…" : "Follow us on Instagram"}
                      </motion.button>
                    </div>
                    {errorMsg && <p className="text-rose-600 text-sm pt-2" role="alert">{errorMsg}</p>}
                  </motion.form>
                </motion.div>
              )}

              {stage === "thanks" && (
                <motion.div key="thanks" variants={fadeSlide} initial="initial" animate="animate" exit="exit" className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1d1d1f]">Thank you so much, {first} {last}! 💛</h3>
                  <p className="text-[#5f5f62]">We’re taking you to our Instagram — see you there!</p>
                  <div className="flex items-center gap-2 text-[#b45309]">
                    <Diya />
                    <span className="animate-pulse">Loading…</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <footer className="text-center text-[#6b6b6b] text-sm py-8">
        © {new Date().getFullYear()} SISA — South Indian Student Association
      </footer>
    </div>
  );
}

function PageTopGradient() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none"
      style={{
        zIndex: 1,
        background:
          "linear-gradient(to bottom, rgba(250,247,239,0.60) 0%, rgba(250,247,239,0.42) 22%, rgba(250,247,239,0.24) 48%, rgba(250,247,239,0.12) 72%, rgba(250,247,239,0.06) 90%, rgba(250,247,239,0.00) 100%)",
      }}
    />
  );
}

function MarigoldTorans({ light = false }: { light?: boolean }) {
  return (
    <div aria-hidden className="w-full select-none relative z-20 pointer-events-none">
      <div className="relative h-20 overflow-visible">
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: light ? "#eadfcd" : "#ffffff1a" }} />
        <div className="absolute inset-x-0 top-0 flex justify-between px-6 sm:px-12">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="relative">
              <div className="w-px h-10 mx-auto" style={{ background: light ? "#d4c7b0" : "#ffffff26" }} />
              <motion.div
                initial={{ scale: 0.95, opacity: 0.9 }}
                animate={{ scale: [0.95, 1, 0.95], opacity: [0.9, 1, 0.9] }}
                transition={{ duration: 2 + (i % 3) * 0.2, repeat: Infinity, ease: EASE }}
                className="w-3.5 h-3.5 rounded-full shadow"
                style={{ background: "#f59e0b", boxShadow: "0 1px 0 rgba(0,0,0,0.08)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KolamBackground({ light = false }: { light?: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none">
      <div
        className="absolute inset-0"
        style={{
          opacity: light ? 0.2 : 0.18,
          backgroundImage:
            "radial-gradient(circle at 25px 25px, rgba(0,0,0,0.10) 1px, transparent 1px), radial-gradient(circle at 5px 5px, rgba(0,0,0,0.08) 1px, transparent 1px)",
          backgroundSize: "30px 30px, 30px 30px",
          backgroundPosition: "0 0, 15px 15px",
          mixBlendMode: light ? "multiply" : "normal",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-transparent" />
    </div>
  );
}

function PeacockFeatherField() {
  const feathers = [
    { top: "12%", left: "6%", scale: 0.8, rot: -8, delay: 0 },
    { top: "18%", left: "82%", scale: 0.65, rot: 6, delay: 0.2 },
    { top: "36%", left: "10%", scale: 0.9, rot: -4, delay: 0.4 },
    { top: "58%", left: "86%", scale: 1.05, rot: 8, delay: 0.1 },
    { top: "72%", left: "8%", scale: 0.75, rot: -6, delay: 0.3 },
    { top: "42%", left: "92%", scale: 0.6, rot: -2, delay: 0.5 },
    { top: "8%", left: "88%", scale: 0.7, rot: 0, delay: 0.25 },
  ];
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {feathers.map((f, i) => (
        <motion.div
          key={i}
          className="absolute opacity-40"
          style={{ top: f.top, left: f.left }}
          initial={{ y: -10, rotate: f.rot, scale: f.scale }}
          animate={{ y: [-10, 6, -6, 10, -10], rotate: [f.rot, f.rot + 4, f.rot - 3, f.rot + 2, f.rot] }}
          transition={{ duration: 22 + (i % 5), delay: f.delay, repeat: Infinity, ease: EASE }}
        >
          <FeatherEyespotSVG idSuffix={`pf-${i}`} />
        </motion.div>
      ))}
    </div>
  );
}

function FeatherEyespotSVG({ idSuffix = "pf" }: { idSuffix?: string }) {
  const haloId = `halo-${idSuffix}`;
  const bodyId = `body-${idSuffix}`;
  const eyeId = `eye-${idSuffix}`;
  return (
    <svg width="200" height="200" viewBox="0 0 220 220">
      <circle cx="110" cy="110" r="96" fill={`url(#${haloId})`} />
      <path d="M110 15 C 150 40, 178 78, 110 200 C 42 78, 70 40, 110 15 Z" fill={`url(#${bodyId})`} opacity="0.9" />
      <circle cx="110" cy="120" r="28" fill={`url(#${eyeId})`} opacity="0.95" />
      <circle cx="126" cy="104" r="6" fill="#fbbf24" opacity="0.8" />
      <defs>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={bodyId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0ea5a4" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <radialGradient id={eyeId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0ea5a4" />
          <stop offset="60%" stopColor="#3b82f6" />
          <stop offset="95%" stopColor="#1f2937" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function TempleGopuram() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-0">
      <motion.svg
        width="100%"
        height="180"
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        initial={{ y: 6, opacity: 0.65 }}
        animate={{ y: [6, 0, 6], opacity: [0.65, 0.8, 0.65] }}
        transition={{ duration: 18, repeat: Infinity, ease: EASE }}
      >
        <defs>
          <linearGradient id="gopuram" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#064e3b" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#065f46" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <rect x="0" y="120" width="1200" height="60" fill="url(#gopuram)" />
        <path d="M80 120 L110 60 L140 120 Z" fill="url(#gopuram)" />
        <path d="M220 120 L260 40 L300 120 Z" fill="url(#gopuram)" />
        <path d="M360 120 L385 70 L410 120 Z" fill="url(#gopuram)" />
        <path d="M520 120 L560 30 L600 120 Z" fill="url(#gopuram)" />
        <path d="M680 120 L710 55 L740 120 Z" fill="url(#gopuram)" />
        <path d="M820 120 L860 35 L900 120 Z" fill="url(#gopuram)" />
        <path d="M980 120 L1010 65 L1040 120 Z" fill="url(#gopuram)" />
      </motion.svg>
    </div>
  );
}

function Diya() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" className="shrink-0">
      <path d="M12 3c1.8 1.8 2.5 3.8 1.8 5.5-.5 1.1-1.3 1.9-1.8 2.3-.5-.4-1.3-1.2-1.8-2.3C9.5 6.8 10.2 4.8 12 3z" fill="#f59e0b">
        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.6s" repeatCount="indefinite" />
      </path>
      <path d="M4 14c0 3.3 3.6 6 8 6s8-2.7 8-6H4z" fill="#fcd34d" />
      <path d="M4 14c2 1.2 4.8 2 8 2s6-.8 8-2" stroke="#78350f" strokeWidth="1" opacity=".25" />
    </svg>
  );
}

// --- Basic test cases (runs once in browser console) ---
if (typeof window !== "undefined" && !(window as any).__SISA_TESTED__) {
  (window as any).__SISA_TESTED__ = true;
  (function __runTests() {
    console.assert(buildIgUrl("mcmastersisa") === "https://www.instagram.com/mcmastersisa/", "IG URL builder failed");
    console.assert(buildIgUrl("mcmastersisa/") === "https://www.instagram.com/mcmastersisa/", "IG URL trailing slash handling failed");
    console.assert(isNonEmpty("a") && !isNonEmpty("   ") && !isNonEmpty("") && !isNonEmpty(null) && !isNonEmpty(undefined), "isNonEmpty failed");
  })();
}
