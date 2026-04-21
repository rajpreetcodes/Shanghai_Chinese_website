"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, AlertTriangle, Users, Calendar, Clock, User, Phone, Mail, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const timeSlots = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM", "10:30 PM",
];

export function ReservationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      if (formspreeId && formspreeId !== "your_formspree_form_id_here") {
        const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Submission failed");
        setStatus("success");
        form.reset();
      } else {
        const name = data.get("name");
        const phone = data.get("phone");
        const date = data.get("date");
        const time = data.get("time");
        const guests = data.get("guests");
        const notes = data.get("notes");
        const body = encodeURIComponent(
          `Reservation request\n\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\nNotes: ${notes ?? ""}`
        );
        window.location.href = `mailto:hello@shanghaichinese.in?subject=Reservation%20Request&body=${body}`;
        setStatus("success");
        form.reset();
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  const today = new Date().toISOString().split("T")[0];

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-brand-gold/30 bg-brand-green-900 p-10 text-center text-brand-cream-50 shadow-luxe">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand-gold" />
        <h3 className="mt-5 font-display text-3xl">Reservation requested</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-cream-50/75">
          We'll confirm by phone or WhatsApp within 30 minutes (during business hours). Looking forward to seeing you!
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-xs uppercase tracking-widest text-brand-gold hover:text-brand-gold-400 cursor-pointer"
        >
          Make another reservation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-brand-green-900/10 bg-white p-7 shadow-sm md:p-10">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full Name" Icon={User}>
          <input name="name" type="text" required placeholder="e.g. Aarav Mehta" className={inputClass} />
        </Field>
        <Field label="Phone Number" Icon={Phone}>
          <input name="phone" type="tel" required pattern="[+0-9\s-]{7,15}" placeholder="+91 98XX XXXXXX" className={inputClass} />
        </Field>
      </div>

      <Field label="Email (optional)" Icon={Mail}>
        <input name="email" type="email" placeholder="you@example.com" className={inputClass} />
      </Field>

      <div className="grid gap-5 md:grid-cols-3">
        <Field label="Date" Icon={Calendar}>
          <input name="date" type="date" required min={today} className={inputClass} />
        </Field>
        <Field label="Time" Icon={Clock}>
          <select name="time" required defaultValue="" className={inputClass}>
            <option value="" disabled>Choose a slot</option>
            <optgroup label="Lunch">
              {timeSlots.slice(0, 6).map((t) => <option key={t}>{t}</option>)}
            </optgroup>
            <optgroup label="Dinner">
              {timeSlots.slice(6).map((t) => <option key={t}>{t}</option>)}
            </optgroup>
          </select>
        </Field>
        <Field label="Guests" Icon={Users}>
          <select name="guests" required defaultValue="2" className={inputClass}>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
            ))}
            <option value="12+">12+ (group)</option>
          </select>
        </Field>
      </div>

      <Field label="Special requests (optional)" Icon={MessageSquare}>
        <textarea name="notes" rows={3} placeholder="Birthday? High chair? Dietary note?" className={`${inputClass} resize-none`} />
      </Field>

      {status === "error" && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-semibold">Couldn't send your request.</p>
            <p className="mt-0.5 text-red-700/80">{errorMsg || "Please try again, or call us directly."}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn("btn-primary w-full !py-4 !text-sm disabled:opacity-70 disabled:cursor-not-allowed")}
      >
        {status === "submitting" ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
        ) : (
          <>Request Reservation</>
        )}
      </button>

      <p className="text-center text-xs text-brand-ink/55">
        We'll confirm availability by phone or WhatsApp within 30 minutes during business hours.
      </p>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-brand-green-900/15 bg-brand-cream-50/50 px-4 py-3 text-sm text-brand-ink placeholder:text-brand-ink/40 focus:border-brand-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold/25 transition-colors";

function Field({
  label,
  Icon,
  children,
}: {
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-green-900/80">
        <Icon className="h-3.5 w-3.5 text-brand-gold" /> {label}
      </span>
      {children}
    </label>
  );
}
