"use client";
import { useMemo, useState, type FormEvent } from "react";
import { CONFIG, CONTACT_EMAIL, STATIC_MODE } from "@/lib/data";
import { blockedSet, fmt, iso, nice, nightsBetween, parse, rangeBlocked } from "@/lib/dates";

const today = new Date();
today.setHours(0, 0, 0, 0);

function Month({ y, m, start, end, onPick }: { y: number; m: number; start: Date | null; end: Date | null; onPick: (d: Date) => void }) {
  const first = new Date(y, m, 1);
  const pad = (first.getDay() + 6) % 7;
  const n = new Date(y, m + 1, 0).getDate();
  return (
    <div className="m">
      <h4>{first.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</h4>
      <div className="days">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <div key={i} className="dow">{d}</div>)}
        {Array.from({ length: pad }, (_, i) => <div key={`p${i}`} />)}
        {Array.from({ length: n }, (_, i) => {
          const dt = new Date(y, m, i + 1);
          const k = iso(dt);
          let dis = dt < today || blockedSet.has(k);
          if (start && !end && dt > start) dis = rangeBlocked(start, dt); // checkout day may itself be booked
          const sel = (start && k === iso(start)) || (end && k === iso(end));
          const inr = start && end && dt > start && dt < end;
          const cls = ["d", sel && "sel", inr && "inr", +dt === +today && "today"].filter(Boolean).join(" ");
          return <button key={k} className={cls} disabled={dis} onClick={() => onPick(dt)}>{i + 1}</button>;
        })}
      </div>
    </div>
  );
}

export default function Booking() {
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [step, setStep] = useState<"dates" | "form">("dates");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  const n = start && end ? nightsBetween(start, end) : 0;
  const total = CONFIG.rate * n + CONFIG.cleaning;
  const next = new Date(view.getFullYear(), view.getMonth() + 1, 1);
  const atStart = view <= new Date(today.getFullYear(), today.getMonth(), 1);

  function pick(d: Date) {
    setHint(null);
    setStatus("idle");
    if (!start || end || d <= start) { setStart(d); setEnd(null); setStep("dates"); return; }
    if (nightsBetween(start, d) < CONFIG.minNights) { setHint(`Minimum stay is ${CONFIG.minNights} nights`); return; }
    setEnd(d);
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!start || !end) return;
    const f = new FormData(e.currentTarget);
    if (STATIC_MODE) {
      const body = `Booking request — North Cottage\n\nName: ${f.get("name")}\nEmail: ${f.get("email")}\nPhone: ${f.get("phone") || "-"}\nCheck-in: ${nice(start)}\nCheck-out: ${nice(end)} (${n} nights)\nGuests: ${guests}\nEstimated total: ${fmt(total)}\n\n${f.get("message") || ""}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Booking request: ${nice(start)} – ${nice(end)}`)}&body=${encodeURIComponent(body)}`;
      setStatus("ok");
      setMsg(`Your email app should open with the request ready to send. If it doesn't, email ${CONTACT_EMAIL}.`);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"), email: f.get("email"), phone: f.get("phone"), message: f.get("message"),
          checkIn: iso(start), checkOut: iso(end), guests,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("ok");
      setMsg(`Thanks ${f.get("name")}! We've received your request for ${nice(start)} – ${nice(end)} and will confirm by email.`);
      setStep("dates"); setStart(null); setEnd(null);
    } catch (err) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  const calHint = hint ?? (!start ? "Select check-in date" : !end ? "Select check-out date" : "Dates selected");

  return (
    <div className="book-grid">
      <div className="cal-box">
        <div className="cal-head">
          <button aria-label="Previous month" disabled={atStart} onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}>←</button>
          <span style={{ fontSize: 14, color: "var(--muted)" }}>{calHint}</span>
          <button aria-label="Next month" onClick={() => setView(next)}>→</button>
        </div>
        <div className="months">
          <Month y={view.getFullYear()} m={view.getMonth()} start={start} end={end} onPick={pick} />
          <Month y={next.getFullYear()} m={next.getMonth()} start={start} end={end} onPick={pick} />
        </div>
        <p className="legend">Minimum stay: {CONFIG.minNights} nights. Struck-through dates are unavailable.</p>
      </div>

      <aside className="card">
        <div className="price">{fmt(CONFIG.rate)} <small>/ night</small></div>
        <div className="fields">
          <div><label>Check-in<span className="v">{start ? nice(start) : "Add date"}</span></label></div>
          <div><label>Check-out<span className="v">{end ? nice(end) : "Add date"}</span></label></div>
          <div className="full">
            <label>Guests
              <select value={guests} onChange={(e) => setGuests(+e.target.value)}>
                {Array.from({ length: CONFIG.maxGuests }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i ? "guests" : "guest"}</option>)}
              </select>
            </label>
          </div>
        </div>

        {n > 0 && (
          <div className="sum">
            <div><span>{fmt(CONFIG.rate)} × {n} night{n > 1 ? "s" : ""}</span><span>{fmt(CONFIG.rate * n)}</span></div>
            <div><span>Cleaning fee</span><span>{fmt(CONFIG.cleaning)}</span></div>
            <div className="tot"><span>Total</span><span>{fmt(total)}</span></div>
          </div>
        )}

        {n > 0 && step === "form" ? (
          <form className="contact" onSubmit={submit}>
            <input name="name" placeholder="Full name" required autoFocus />
            <input name="email" type="email" placeholder="Email" required />
            <input name="phone" type="tel" placeholder="Phone (optional)" />
            <textarea name="message" placeholder="Anything we should know? (optional)" />
            <button className="btn" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Request to book"}
            </button>
          </form>
        ) : (
          <button className="btn" disabled={n === 0} onClick={() => setStep("form")}>{n ? "Continue" : "Select dates"}</button>
        )}

        {(status === "ok" || status === "error") && (
          <div className="ok" style={{ display: "block", background: status === "error" ? "#f6e3e0" : undefined }}>{msg}</div>
        )}
        <p className="note">You won’t be charged yet. We’ll confirm availability by email.</p>
      </aside>
    </div>
  );
}
