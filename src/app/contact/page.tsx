import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { units } from "@/config/units";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a strategic conversation with Fortis.",
};

const fieldClass =
  "w-full border border-fortis-line bg-fortis-bg-raised px-4 py-3 text-sm text-fortis-body placeholder:text-fortis-muted focus:border-fortis-accent focus:outline-none";
const labelClass = "text-xs uppercase tracking-widest2 text-fortis-accent";

export default function ContactPage() {
  return (
    <section className="py-24 md:py-32">
      <Container className="grid gap-16 md:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Contact</p>
          <h1 className="mt-4 font-display text-4xl text-fortis-heading">Request a Strategic Conversation</h1>
          <p className="mt-6 text-sm leading-relaxed text-fortis-body">
            Tell us about your organization and what you&apos;re facing. A member of the Fortis team will follow up
            to schedule an executive conversation — not a sales call.
          </p>
        </div>

        {/*
          Netlify Forms: this is a plain HTML form (no JS required) so
          Netlify's build-time bot can detect and provision it. See
          netlify.toml / README for the one-time setup step.
        */}
        <form
          name="strategic-conversation"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          action="/contact/thank-you"
          className="grid gap-5 sm:grid-cols-2"
        >
          <input type="hidden" name="form-name" value="strategic-conversation" />
          <p className="hidden">
            <label>
              Don&apos;t fill this out: <input name="bot-field" />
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
                .filter((u) => !u.parentSlug)
                .map((u) => (
                  <option key={u.slug}>{u.name}</option>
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

          <button
            type="submit"
            className="mt-2 border border-fortis-accent bg-fortis-accent px-6 py-3 text-sm text-fortis-bg hover:bg-fortis-accent-strong hover:border-fortis-accent-strong sm:col-span-2"
          >
            Request a Strategic Conversation
          </button>
        </form>
      </Container>
    </section>
  );
}
