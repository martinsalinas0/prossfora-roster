import ContactForm from "@/app/components/forms/ContactForm";
import { CONTACT_EMAIL } from "@/lib/contact";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-cerulean-50 via-white to-olive-50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* HEADER */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-cerulean mb-4">
            Contact
          </h1>
          <p className="text-lg text-pacific-600 max-w-xl mx-auto">
            Questions about plans, onboarding, or whether Roster fits how you
            run work.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          {/* FORM */}
          <div className="lg:col-span-3 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <div className="h-1.5 bg-linear-to-r from-cerulean via-pacific to-olive" />

            <ContactForm />
          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <div className="border-b border-border bg-cerulean-50/60 px-6 py-4">
                <h2 className="font-semibold text-cerulean">Reach us</h2>
              </div>

              <div className="p-6 space-y-5 text-sm">
                <div className="border-l-2 border-olive-300 pl-3">
                  <p className="text-xs uppercase tracking-wide text-pacific-500">
                    Email
                  </p>
                  <p className="mt-1 font-medium text-cerulean-800">
                    {CONTACT_EMAIL}
                  </p>
                </div>

                <div className="border-l-2 border-pacific-300 pl-3">
                  <p className="text-xs uppercase tracking-wide text-pacific-500">
                    Phone
                  </p>
                  <p className="mt-1 font-medium text-cerulean-800">
                    (512) 555-0142
                  </p>
                </div>

                <div className="border-l-2 border-yarrow-300 pl-3">
                  <p className="text-xs uppercase tracking-wide text-pacific-500">
                    Office
                  </p>
                  <p className="mt-1 font-medium text-cerulean-800">
                    1204 Bouldin Ave
                    <br />
                    Austin, TX 78704
                  </p>
                </div>

                <div className="border-l-2 border-cerulean-300 pl-3">
                  <p className="text-xs uppercase tracking-wide text-pacific-500">
                    Hours
                  </p>
                  <p className="mt-1 font-medium text-cerulean-800">
                    Mon–Fri, 8am–6pm CT
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-olive-200 bg-olive-50/50 p-6">
              <h3 className="font-semibold text-olive-900 text-sm">
                Already a customer?
              </h3>
              <p className="mt-2 text-sm text-olive-800">
                Support requests go through the app so we can see the job in
                question.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Demo contact details — replace with your real ones before launch.
        </p>
      </div>
    </div>
  );
}
