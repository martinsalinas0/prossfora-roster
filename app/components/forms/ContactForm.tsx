"use client";

import { CONTACT_EMAIL } from "@/lib/contact";

// There is no backend endpoint for this yet, so the form hands the message to
// the visitor's own email app instead of pretending to send it.
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const get = (key: string) => String(data.get(key) ?? "").trim();

  const details = [
    ["Name", get("name")],
    ["Company", get("company")],
    ["Email", get("email")],
    ["Phone", get("phone")],
    ["Crew size", get("crewSize")],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);

  const subject = encodeURIComponent(`Roster inquiry from ${get("name")}`);
  const body = encodeURIComponent(
    [get("message"), "", ...details].join("\r\n"),
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
};

const ContactForm = () => (
  <form onSubmit={handleSubmit} className="p-7 space-y-5">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div>
        <label
          htmlFor="name"
          className="block text-xs uppercase tracking-wide text-pacific-500 mb-1.5"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          type="text"
          placeholder="Jane Okafor"
          className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-cerulean-800 placeholder:text-muted-foreground focus:border-cerulean-400 focus:outline-none focus:ring-2 focus:ring-cerulean-100 transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="company"
          className="block text-xs uppercase tracking-wide text-pacific-500 mb-1.5"
        >
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          placeholder="Ridgeline Services"
          className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-cerulean-800 placeholder:text-muted-foreground focus:border-cerulean-400 focus:outline-none focus:ring-2 focus:ring-cerulean-100 transition-colors"
        />
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div>
        <label
          htmlFor="email"
          className="block text-xs uppercase tracking-wide text-pacific-500 mb-1.5"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          required
          type="email"
          placeholder="jane@example.com"
          className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-cerulean-800 placeholder:text-muted-foreground focus:border-cerulean-400 focus:outline-none focus:ring-2 focus:ring-cerulean-100 transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="phone"
          className="block text-xs uppercase tracking-wide text-pacific-500 mb-1.5"
        >
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="(512) 555-0142"
          className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-cerulean-800 placeholder:text-muted-foreground focus:border-cerulean-400 focus:outline-none focus:ring-2 focus:ring-cerulean-100 transition-colors"
        />
      </div>
    </div>

    <div>
      <label
        htmlFor="crewSize"
        className="block text-xs uppercase tracking-wide text-pacific-500 mb-1.5"
      >
        Crew size
      </label>
      <select
        id="crewSize"
        name="crewSize"
        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-cerulean-800 focus:border-cerulean-400 focus:outline-none focus:ring-2 focus:ring-cerulean-100 transition-colors"
      >
        <option>1–5 people</option>
        <option>6–20 people</option>
        <option>21–50 people</option>
        <option>More than 50</option>
      </select>
    </div>

    <div>
      <label
        htmlFor="message"
        className="block text-xs uppercase tracking-wide text-pacific-500 mb-1.5"
      >
        Message
      </label>
      <textarea
        id="message"
        name="message"
        required
        rows={5}
        placeholder="Tell us how you route work today."
        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-cerulean-800 placeholder:text-muted-foreground focus:border-cerulean-400 focus:outline-none focus:ring-2 focus:ring-cerulean-100 transition-colors resize-none"
      />
    </div>

    <button
      type="submit"
      className="w-full rounded-lg bg-olive px-5 py-3 font-semibold text-white hover:bg-olive-700 transition-colors shadow-md"
    >
      Send message
    </button>

    <p className="text-center text-xs text-muted-foreground">
      This opens a draft in your email app. We usually reply within one business
      day.
    </p>
  </form>
);

export default ContactForm;
