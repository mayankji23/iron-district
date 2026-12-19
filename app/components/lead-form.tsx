"use client";

import { useState } from "react";
import { programs, siteConfig, whatsappLink } from "@/site.config";

const timeSlots = ["Morning (5–10 AM)", "Midday (10 AM–4 PM)", "Evening (4–10 PM)"];

type Status = "idle" | "sending" | "done" | "error";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState(programs[0].title);
  const [slot, setSlot] = useState(timeSlots[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const waMessage = `Hi ${siteConfig.name}! I'm ${name || "interested in training"}. Program: ${program}. Preferred time: ${slot}. My number: ${phone}.`;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const digits = phone.replace(/\D/g, "").replace(/^(91)(?=\d{10}$)/, "");
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: digits, program, slot }),
      });
      if (!res.ok) throw new Error("submit failed");
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Something went wrong saving your details — you can still reach us on WhatsApp below.");
    }
  }

  if (status === "done") {
    return (
      <div className="border border-[#d4a96b]/40 bg-[#d4a96b]/10 p-8">
        <p className="text-[10px] font-bold tracking-[0.25em] text-[#d4a96b]">YOU'RE IN.</p>
        <h3 className="mt-3 text-3xl font-black tracking-[-0.04em]">
          We'll call you back shortly.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-6 text-white/55">
          Your details are saved. Want a faster reply? Message us directly on WhatsApp —
          we usually respond within a few hours.
        </p>
        <a
          href={whatsappLink(waMessage)}
          target="_blank"
          rel="noreferrer"
          className="button-solid mt-6 inline-flex items-center gap-3 px-6 py-4 text-[9px] font-bold tracking-[0.22em]"
        >
          CHAT ON WHATSAPP <span className="text-base">&rarr;</span>
        </a>
      </div>
    );
  }

  const inputCls =
    "w-full border border-white/15 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-[#d4a96b]";
  const labelCls = "mb-2 block text-[9px] font-bold tracking-[0.22em] text-white/50";

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className={labelCls}>NAME</label>
          <input
            id="lead-name"
            className={inputCls}
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="lead-phone" className={labelCls}>PHONE</label>
          <input
            id="lead-phone"
            className={inputCls}
            placeholder="10-digit mobile number"
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-program" className={labelCls}>PROGRAM</label>
          <select
            id="lead-program"
            className={`${inputCls} appearance-none [&>option]:bg-[#131513]`}
            value={program}
            onChange={(e) => setProgram(e.target.value)}
          >
            {programs.map((p) => (
              <option key={p.number} value={p.title}>{p.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="lead-slot" className={labelCls}>PREFERRED TIME</label>
          <select
            id="lead-slot"
            className={`${inputCls} appearance-none [&>option]:bg-[#131513]`}
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
          >
            {timeSlots.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs font-semibold tracking-wide text-red-400">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="button-solid inline-flex w-fit items-center gap-4 px-6 py-4 text-[9px] font-bold tracking-[0.22em] disabled:opacity-60"
        >
          {status === "sending" ? "SENDING…" : "REQUEST A CALLBACK"} <span className="text-base">&rarr;</span>
        </button>
        <a
          href={whatsappLink("Hi IRON DISTRICT! I'd like to know more about your programs.")}
          target="_blank"
          rel="noreferrer"
          className="text-[10px] font-bold tracking-[0.18em] text-white/50 underline-offset-4 hover:text-[#d4a96b] hover:underline"
        >
          or chat on WhatsApp directly
        </a>
      </div>

      <p className="text-[10px] leading-5 tracking-[0.08em] text-white/30">
        By submitting, you agree to be contacted about programs and memberships.
        We never share your number.
      </p>
    </form>
  );
}
