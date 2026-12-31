"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import JobFields, { useJobFields } from "@/app/components/forms/JobFields";
import { CURRENT_EMPLOYEE_ID } from "@/lib/currentUser";
import { toLocalISODate } from "@/lib/format";
import { useData } from "@/lib/store/DataProvider";

const RequestJobPage = () => {
  const router = useRouter();
  const { customers, employees, addJob } = useData();
  const employee = employees.find((e) => e.id === CURRENT_EMPLOYEE_ID)!;
  const fields = useJobFields(customers);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fields.isComplete) return;

    addJob({
      ...fields.values,
      contractorId: null,
      status: "pending",
      payType: null,
      hoursWorked: null,
      scheduledDate: null,
      scheduledTime: null,
      completedDate: null,
      createdById: employee.employeeId,
      createdDate: toLocalISODate(new Date()),
      cancellationReason: null,
      reviewedById: null,
      rejectionReason: null,
    });

    router.push("/employee");
  };

  return (
    <div className="p-6 space-y-6">
      <Link
        href="/employee"
        className="inline-flex items-center gap-1 text-sm text-pacific-600 hover:text-olive-700 transition-colors"
      >
        ← Back to dashboard
      </Link>

      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden max-w-xl">
        <div className="border-b border-border bg-cerulean-50/60 px-6 py-4">
          <h1 className="font-semibold text-cerulean">Submit a Job</h1>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <JobFields fields={fields} />

          <button
            type="submit"
            disabled={!fields.isComplete}
            className="rounded-md bg-cerulean px-3 py-1.5 text-sm font-medium text-white hover:bg-cerulean-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Job
          </button>
        </form>
      </div>
    </div>
  );
};

export default RequestJobPage;
