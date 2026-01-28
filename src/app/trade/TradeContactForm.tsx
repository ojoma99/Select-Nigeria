"use client";

import { useMemo, useState } from "react";
import { Building2, Mail, MapPin, Send } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  organization: string;
  hub: string;
  category: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  organization: "",
  hub: "Lagos (Apapa / Tin Can)",
  category: "Cocoa",
  message: "",
};

export function TradeContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const isValid = useMemo(() => {
    return (
      form.name.trim().length >= 2 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) &&
      form.message.trim().length >= 12
    );
  }, [form.email, form.message, form.name]);

  return (
    <div>
      {status === "sent" ? (
        <div className="rounded-xl bg-emerald/10 p-4 ring-1 ring-emerald/20">
          <div className="text-sm font-semibold text-ink dark:text-foreground">
            ✓ Request received
          </div>
          <div className="mt-1 text-sm text-muted">
            We’ll respond within 24 hours with the next steps and relevant export
            hub introductions.
          </div>
          <button
            type="button"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-white/70 px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-black/5 transition hover:bg-white/90 dark:bg-white/[0.03] dark:text-foreground dark:ring-white/10 dark:hover:bg-white/[0.05]"
            onClick={() => {
              setForm(initialState);
              setStatus("idle");
            }}
          >
            Send another request
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!isValid) return;
            setStatus("sent");
          }}
          className="grid gap-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Full name
              </span>
              <input
                value={form.name}
                onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                placeholder="Your name"
                className="h-11 rounded-xl bg-white/70 px-4 text-sm text-ink ring-1 ring-black/5 outline-none transition focus:ring-2 focus:ring-emerald/30 dark:bg-white/[0.03] dark:text-foreground dark:ring-white/10"
                autoComplete="name"
                required
              />
            </label>

            <label className="grid gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Email
              </span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  value={form.email}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, email: e.target.value }))
                  }
                  placeholder="you@company.com"
                  className="h-11 w-full rounded-xl bg-white/70 pl-10 pr-4 text-sm text-ink ring-1 ring-black/5 outline-none transition focus:ring-2 focus:ring-emerald/30 dark:bg-white/[0.03] dark:text-foreground dark:ring-white/10"
                  autoComplete="email"
                  inputMode="email"
                  required
                />
              </div>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Organization (optional)
              </span>
              <div className="relative">
                <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  value={form.organization}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, organization: e.target.value }))
                  }
                  placeholder="Company / cooperative"
                  className="h-11 w-full rounded-xl bg-white/70 pl-10 pr-4 text-sm text-ink ring-1 ring-black/5 outline-none transition focus:ring-2 focus:ring-emerald/30 dark:bg-white/[0.03] dark:text-foreground dark:ring-white/10"
                />
              </div>
            </label>

            <label className="grid gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Preferred export hub
              </span>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <select
                  value={form.hub}
                  onChange={(e) => setForm((s) => ({ ...s, hub: e.target.value }))}
                  className="h-11 w-full appearance-none rounded-xl bg-white/70 pl-10 pr-10 text-sm text-ink ring-1 ring-black/5 outline-none transition focus:ring-2 focus:ring-emerald/30 dark:bg-white/[0.03] dark:text-foreground dark:ring-white/10"
                >
                  <option>Lagos (Apapa / Tin Can)</option>
                  <option>Onne (Rivers)</option>
                  <option>Calabar (Cross River)</option>
                  <option>Kano (Inland dry port)</option>
                </select>
              </div>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Export category
              </span>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((s) => ({ ...s, category: e.target.value }))
                }
                className="h-11 w-full appearance-none rounded-xl bg-white/70 px-4 text-sm text-ink ring-1 ring-black/5 outline-none transition focus:ring-2 focus:ring-emerald/30 dark:bg-white/[0.03] dark:text-foreground dark:ring-white/10"
              >
                <option>Crude Oil</option>
                <option>Cocoa</option>
                <option>Sesame Seeds</option>
                <option>Cashew Nuts</option>
                <option>Solid Minerals</option>
              </select>
            </label>

            <div className="rounded-xl bg-gold/10 p-4 ring-1 ring-gold/25">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                What you’ll get
              </div>
              <div className="mt-1 text-sm font-semibold text-ink dark:text-foreground">
                Buyer-intro pathway + incentives checklist
              </div>
              <div className="mt-1 text-xs text-muted">
                Clear next steps across documentation, logistics, and compliance.
              </div>
            </div>
          </div>

          <label className="grid gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              What are you exporting and to where?
            </span>
            <textarea
              value={form.message}
              onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
              placeholder="Tell us your product specs, target markets, estimated monthly volume, and timeline."
              className="min-h-[120px] resize-y rounded-xl bg-white/70 px-4 py-3 text-sm text-ink ring-1 ring-black/5 outline-none transition focus:ring-2 focus:ring-emerald/30 dark:bg-white/[0.03] dark:text-foreground dark:ring-white/10"
              required
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-muted">
              Minimum message length: <span className="font-semibold">12</span>{" "}
              characters.
            </div>
            <button
              type="submit"
              disabled={!isValid}
              className={[
                "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isValid
                  ? "bg-emerald text-white shadow-sm hover:bg-emerald/90 active:bg-emerald/85"
                  : "cursor-not-allowed bg-emerald/40 text-white/90",
              ].join(" ")}
            >
              Connect with export hubs <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

