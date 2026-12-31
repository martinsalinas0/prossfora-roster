"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import JobFields, {
  FormField,
  inputClass,
  useJobFields,
} from "@/app/components/forms/JobFields";
import { CURRENT_ADMIN_ID } from "@/lib/currentUser";
import { toLocalISODate } from "@/lib/format";
import { useData } from "@/lib/store/DataProvider";
import type { PayType } from "@/lib/types";

const CreateNewJobForm = () => {
  const router = useRouter();
  const { addJob, contractors, customers, employees } = useData();
  const admin = employees.find((e) => e.id === CURRENT_ADMIN_ID)!;

  const fields = useJobFields(customers);
  const [contractorId, setContractorId] = useState("");
  const [payType, setPayType] = useState<PayType | null>(null);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fields.isComplete) return;

    addJob({
      ...fields.values,
      contractorId: contractorId || null,
      status: "open",
      payType,
      hoursWorked: null,
      scheduledDate: scheduledDate || null,
      scheduledTime: (scheduledDate && scheduledTime) || null,
      completedDate: null,
      createdById: admin.employeeId,
      createdDate: toLocalISODate(new Date()),
      cancellationReason: null,
      reviewedById: null,
      rejectionReason: null,
    });

    router.push("/admin/jobs");
  };

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden max-w-xl">
      <div className="border-b border-border bg-cerulean-50/60 px-6 py-4">
        <h1 className="font-semibold text-cerulean">Create New Job</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <JobFields fields={fields} />

        <FormField label="Contractor (optional)">
          <select
            value={contractorId}
            onChange={(e) => setContractorId(e.target.value)}
            className={inputClass}
          >
            <option value="">Unassigned</option>
            {contractors
              .filter((c) => c.status === "active")
              .map((c) => (
                <option key={c.contractorId} value={c.contractorId}>
                  {c.name}
                  {c.company ? ` — ${c.company}` : ""}
                </option>
              ))}
          </select>
        </FormField>

        <fieldset>
          <legend className="text-xs uppercase tracking-wide text-pacific-500">
            Pay type
          </legend>
          <div className="mt-2 flex gap-4 text-sm text-cerulean-800">
            {(
              [
                [null, "Not set"],
                ["hourly", "Hourly"],
                ["flat", "Flat"],
              ] as const
            ).map(([value, label]) => (
              <label key={label} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payType"
                  checked={payType === value}
                  onChange={() => setPayType(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Scheduled date (optional)">
            <input
              type="date"
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              className={inputClass}
            />
          </FormField>
          <FormField label="Scheduled time (optional)">
            <input
              type="time"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              disabled={!scheduledDate}
              className={`${inputClass} disabled:opacity-50`}
            />
          </FormField>
        </div>

        <button
          type="submit"
          disabled={!fields.isComplete}
          className="rounded-md bg-cerulean px-3 py-1.5 text-sm font-medium text-white hover:bg-cerulean-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Create Job
        </button>
      </form>
    </div>
  );
};

export default CreateNewJobForm;
