"use client";

import { useState } from "react";
import { site } from "@/app/content/site";

export default function ContactWindow() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // No backend yet — placeholder behaviour.
    setSent(true);
  }

  if (sent) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="pixel" style={{ fontSize: 12 }}>
          MESSAGE QUEUED ✓
        </div>
        <p style={{ margin: 0 }}>
          Thanks {form.name || "there"} — this demo doesn&apos;t send mail yet.
          Connect a backend (or mailto) later.
        </p>
        <button className="os-btn" onClick={() => setSent(false)}>
          ← WRITE ANOTHER
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <h2 className="pixel" style={{ fontSize: 14, margin: 0 }}>
        Contact
      </h2>
      <p style={{ margin: 0, color: "var(--os-fg-dim)" }}>
        {site.availability} · {site.email}
      </p>
      <label className="pixel" style={{ fontSize: 9 }}>
        NAME
      </label>
      <input
        className="os-input"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Ada Lovelace"
        required
      />
      <label className="pixel" style={{ fontSize: 9 }}>
        EMAIL
      </label>
      <input
        className="os-input"
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="you@studio.com"
        required
      />
      <label className="pixel" style={{ fontSize: 9 }}>
        MESSAGE
      </label>
      <textarea
        className="os-input"
        rows={4}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="Tell me about the project…"
        required
      />
      <button className="os-btn" type="submit">
        SEND MESSAGE
      </button>
    </form>
  );
}
