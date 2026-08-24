"use client";

import { useEffect, useRef, useState } from "react";
import {
  ALL_SERVICE_NAMES,
  PHONE_DISPLAY,
  PHONE_TEL,
  TIME_SLOTS,
} from "@/lib/data";

type FormState = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

const EMPTY: FormState = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

type Errors = Partial<Record<keyof FormState, string>>;
type Status = "idle" | "sending" | "demo-notice";

function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

export default function AppointmentForm() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  // Allow service cards / bridal CTA to pre-select a service here.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (!ALL_SERVICE_NAMES.includes(detail)) return;
      setValues((v) => ({ ...v, service: detail }));
      setStatus("idle");
    };
    window.addEventListener("anumz:select-service", onSelect);
    return () => window.removeEventListener("anumz:select-service", onSelect);
  }, []);

  const set =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      setErrors((err) => ({ ...err, [field]: undefined }));
    };

  const validate = (): Errors => {
    const errs: Errors = {};
    if (values.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[\d+\-\s()]{9,16}$/.test(values.phone.trim()))
      errs.phone = "Please enter a valid phone number.";
    if (!values.service) errs.service = "Please choose a service.";
    if (!values.date) errs.date = "Please pick a date.";
    else if (values.date < todayISO()) errs.date = "Date cannot be in the past.";
    if (!values.time) errs.time = "Please pick a preferred time.";
    return errs;
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const firstKey = Object.keys(errs)[0];
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstKey}"]`)
        ?.focus();
      return;
    }

    /**
     * DEMO SUBMISSION — no backend is connected yet.
     * To go live: POST `values` to your endpoint / email service here
     * (e.g. a Next.js Route Handler, Formspree or Resend), then show a
     * real confirmation on success.
     */
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("demo-notice");
    }, 900);
  };

  const inputClass = (invalid?: boolean) =>
    `w-full border-b bg-transparent py-3 text-sm tracking-wide outline-none transition-colors placeholder:text-charcoal/35 ${
      invalid
        ? "border-rose-deep"
        : "border-sand focus:border-espresso"
    }`;

  const labelClass =
    "field-label block text-[10px] font-semibold tracking-[0.26em] text-taupe uppercase";

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-label="Appointment request form"
      className="rounded-sm border border-sand bg-white/70 p-7 sm:p-10"
    >
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="af-name" className={labelClass}>
            Name
          </label>
          <input
            id="af-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "af-name-error" : undefined}
            className={inputClass(!!errors.name)}
          />
          {errors.name && (
            <p id="af-name-error" role="alert" className="mt-2 text-xs text-rose-deep">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="af-phone" className={labelClass}>
            Phone Number
          </label>
          <input
            id="af-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="03XX XXXXXXX"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "af-phone-error" : undefined}
            className={inputClass(!!errors.phone)}
          />
          {errors.phone && (
            <p id="af-phone-error" role="alert" className="mt-2 text-xs text-rose-deep">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="field sm:col-span-2">
          <label htmlFor="af-service" className={labelClass}>
            Service
          </label>
          <select
            id="af-service"
            name="service"
            value={values.service}
            onChange={set("service")}
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "af-service-error" : undefined}
            className={`${inputClass(!!errors.service)} cursor-pointer`}
          >
            <option value="" disabled>
              Select a service
            </option>
            {ALL_SERVICE_NAMES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="af-service-error" role="alert" className="mt-2 text-xs text-rose-deep">
              {errors.service}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="af-date" className={labelClass}>
            Preferred Date
          </label>
          <input
            id="af-date"
            name="date"
            type="date"
            min={todayISO()}
            value={values.date}
            onChange={set("date")}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "af-date-error" : undefined}
            className={`${inputClass(!!errors.date)} cursor-pointer`}
          />
          {errors.date && (
            <p id="af-date-error" role="alert" className="mt-2 text-xs text-rose-deep">
              {errors.date}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="af-time" className={labelClass}>
            Preferred Time
          </label>
          <select
            id="af-time"
            name="time"
            value={values.time}
            onChange={set("time")}
            aria-invalid={!!errors.time}
            aria-describedby={errors.time ? "af-time-error" : undefined}
            className={`${inputClass(!!errors.time)} cursor-pointer`}
          >
            <option value="" disabled>
              Select a time
            </option>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.time && (
            <p id="af-time-error" role="alert" className="mt-2 text-xs text-rose-deep">
              {errors.time}
            </p>
          )}
        </div>

        <div className="field sm:col-span-2">
          <label htmlFor="af-message" className={labelClass}>
            Message <span className="normal-case opacity-70">(optional)</span>
          </label>
          <textarea
            id="af-message"
            name="message"
            rows={3}
            maxLength={500}
            placeholder="Anything we should know before your visit?"
            value={values.message}
            onChange={set("message")}
            className={`${inputClass(false)} resize-none`}
          />
        </div>
      </div>

      <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-dark disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Request Appointment"}
        </button>
        <p className="text-xs text-charcoal/55">
          Prefer to talk?{" "}
          <a href={PHONE_TEL} className="font-semibold text-espresso underline underline-offset-4 hover:text-mocha">
            Call {PHONE_DISPLAY}
          </a>
        </p>
      </div>

      <div aria-live="polite">
        {status === "demo-notice" && (
          <p className="mt-6 rounded-sm border border-taupe/40 bg-sand/50 p-5 text-sm leading-relaxed text-espresso">
            Thank you, {values.name.split(" ")[0] || "there"}! This website is
            currently a design preview — online booking is not connected yet, so
            no appointment has been made. Please call{" "}
            <a href={PHONE_TEL} className="font-semibold underline underline-offset-4">
              {PHONE_DISPLAY}
            </a>{" "}
            to confirm your visit.
          </p>
        )}
      </div>
    </form>
  );
}
