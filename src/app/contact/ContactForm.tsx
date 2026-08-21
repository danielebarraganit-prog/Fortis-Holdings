"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { units } from "@/config/units";

const fieldClass =
  "w-full border border-fortis-line bg-fortis-bg-raised px-4 py-3 text-sm text-fortis-body placeholder:text-fortis-muted focus:border-fortis-accent focus:outline-none";
const labelClass = "text-xs uppercase tracking-widest2 text-fortis-accent";

export function ContactForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const body = new URLSearchParams(
      Array.from(formData.entries(), ([key, value]) => [key, String(value)]),
    );

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      router.push("/contact/thank-you");
    } catch {
      setError("We couldn't send your request. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <form
      name="strategic-conversation"
      method="POST"
      action="/__forms.html"
      onSubmit={handleSubmit}
      className="grid gap-5 sm:grid-cols-2"
    >
      <input type="hidden" name="form-name" value="strategic-conversation" />
      <p className="hidden" aria-hidden="true">
        <label>
          Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className={labelClass}>Name</span>
        <input required name="name" className={fieldClass} />
      </label>

      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className={labelClass}>Organization</span>
        <input required name="organization" className={fieldClass} />
      </label>

      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className={labelClass}>Position</span>
        <input required name="position" className={fieldClass} />
      </label>

      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className={labelClass}>Email</span>
        <input required type="email" name="email" className={fieldClass} />
      </label>

      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className={labelClass}>Country</span>
        <input required name="country" className={fieldClass} />
      </label>

      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className={labelClass}>Organization type</span>
        <select required name="organization_type" className={fieldClass} defaultValue="">
          <option value="" disabled>
            Select
          </option>
          <option>Hospital / Health System</option>
          <option>Clinic Network</option>
          <option>Healthcare Investor</option>
          <option>Healthcare Startup</option>
          <option>Other</option>
        </select>
      </label>

      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className={labelClass}>Area of interest</span>
        <select required name="area_of_interest" className={fieldClass} defaultValue="">
          <option value="" disabled>
            Select
          </option>
          {units
            .filter((unit) => !unit.parentSlug)
            .map((unit) => (
              <option key={unit.slug}>{unit.name}</option>
            ))}
          <option>Not sure yet</option>
        </select>
      </label>

      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className={labelClass}>Estimated organization size</span>
        <select required name="organization_size" className={fieldClass} defaultValue="">
          <option value="" disabled>
            Select
          </option>
          <option>Under 100 employees</option>
          <option>100–500 employees</option>
          <option>500–2,000 employees</option>
          <option>2,000+ employees</option>
        </select>
      </label>

      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className={labelClass}>Preferred contact method</span>
        <select required name="preferred_contact" className={fieldClass} defaultValue="">
          <option value="" disabled>
            Select
          </option>
          <option>Email</option>
          <option>Phone</option>
          <option>Video call</option>
        </select>
      </label>

      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className={labelClass}>Challenge</span>
        <textarea required name="challenge" rows={4} className={fieldClass} />
      </label>

      {error ? (
        <p role="alert" className="text-sm text-red-400 sm:col-span-2">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 border border-fortis-accent bg-fortis-accent px-6 py-3 text-sm text-fortis-bg hover:border-fortis-accent-strong hover:bg-fortis-accent-strong disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
      >
        {isSubmitting ? "Sending…" : "Request a Strategic Conversation"}
      </button>
    </form>
  );
}
