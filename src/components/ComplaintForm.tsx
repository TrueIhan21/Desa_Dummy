"use client";

import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export default function ComplaintForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState<string>("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.message ?? "Pengaduan gagal dikirim.");
      }

      const data = await response.json();
      setState("success");
      setMessage(data.message ?? "Pengaduan berhasil dikirim.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Pengaduan gagal dikirim."
      );
    }
  }

  return (
    <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
      <p className="text-xs uppercase tracking-[0.3em] text-muted">
        Kontak & Pengaduan
      </p>
      <h3 className="mt-3 text-2xl">Sampaikan Pesan Warga</h3>
      <p className="mt-3 text-sm text-muted">
        Isi formulir ini untuk mengirim pertanyaan, saran, atau pengaduan. Tim
        desa akan merespons secepat mungkin.
      </p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm font-semibold text-foreground" htmlFor="name">
            Nama Lengkap
          </label>
          <input
            className="mt-2 w-full rounded-2xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
            id="name"
            name="name"
            placeholder="Contoh: Rahmawati"
            required
          />
        </div>
        <div>
          <label
            className="text-sm font-semibold text-foreground"
            htmlFor="phone"
          >
            Nomor WhatsApp
          </label>
          <input
            className="mt-2 w-full rounded-2xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
            id="phone"
            name="phone"
            placeholder="Contoh: 081234567890"
            required
          />
        </div>
        <div>
          <label
            className="text-sm font-semibold text-foreground"
            htmlFor="category"
          >
            Kategori Pesan
          </label>
          <select
            className="mt-2 w-full rounded-2xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
            id="category"
            name="category"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Pilih kategori
            </option>
            <option value="pelayanan">Pelayanan Publik</option>
            <option value="infrastruktur">Infrastruktur</option>
            <option value="kesehatan">Kesehatan</option>
            <option value="lainnya">Lainnya</option>
          </select>
        </div>
        <div>
          <label
            className="text-sm font-semibold text-foreground"
            htmlFor="message"
          >
            Pesan
          </label>
          <textarea
            className="mt-2 min-h-[140px] w-full rounded-2xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
            id="message"
            name="message"
            placeholder="Tuliskan detail pengaduan atau pertanyaan Anda..."
            required
          />
        </div>
        <button
          className="w-full rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={state === "loading"}
        >
          {state === "loading" ? "Mengirim..." : "Kirim Pengaduan"}
        </button>
      </form>
      {message ? (
        <div
          className={`mt-4 rounded-2xl border px-4 py-3 text-sm ${
            state === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          {message}
        </div>
      ) : null}
    </div>
  );
}
