import type {
  CalendarVisit,
  Contractor,
  CustomerInvoiceRecord,
  Employee,
  Customer,
  CustomerRecord,
  Job,
  JobRecord,
  JobStatus,
  PaymentRecord,
} from "./types";

const UNKNOWN = "Unknown";

/** Builds a lookup from a person's ID code to their current name. */
export const nameLookup = <T extends { name: string }>(
  people: T[],
  getId: (person: T) => string,
) => {
  const names = new Map(people.map((p) => [getId(p), p.name]));
  return (id: string) => names.get(id) ?? UNKNOWN;
};

export const resolveJobs = (
  jobs: JobRecord[],
  customers: CustomerRecord[],
  contractors: Contractor[],
  employees: Employee[],
): Job[] => {
  const customerName = nameLookup(customers, (c) => c.customerId);
  const contractorName = nameLookup(contractors, (c) => c.contractorId);
  const employeeName = nameLookup(employees, (e) => e.employeeId);
  return jobs.map((job) => ({
    ...job,
    customer: customerName(job.customerId),
    contractor: job.contractorId && contractorName(job.contractorId),
    createdBy: employeeName(job.createdById),
    reviewedBy: job.reviewedById && employeeName(job.reviewedById),
  }));
};

export const withJobCounts = (
  customers: CustomerRecord[],
  jobs: JobRecord[],
): Customer[] =>
  customers.map((customer) => ({
    ...customer,
    jobCount: jobs.filter((j) => j.customerId === customer.customerId).length,
  }));

const CLOSED_STATUSES: JobStatus[] = [
  "completed",
  "paid",
  "cancelled",
  "rejected",
];

export const isOpenJob = (job: { status: JobStatus }) =>
  !CLOSED_STATUSES.includes(job.status);

/** Invoices the customer has received but not paid. Drafts aren't owed yet. */
export const isUnpaidInvoice = (
  invoice: Pick<CustomerInvoiceRecord, "status">,
) => invoice.status !== "paid" && invoice.status !== "draft";

export const balanceDue = (
  invoices: Pick<CustomerInvoiceRecord, "status" | "total">[],
) => invoices.filter(isUnpaidInvoice).reduce((sum, i) => sum + i.total, 0);

/** Settled payments for the month containing `today` (YYYY-MM-DD). */
export const revenueForMonth = (
  payments: Pick<PaymentRecord, "status" | "date" | "amount">[],
  today: string,
) =>
  payments
    .filter((p) => p.status === "succeeded" || p.status === "processed")
    .filter((p) => p.date.slice(0, 7) === today.slice(0, 7))
    .reduce((sum, p) => sum + p.amount, 0);

/** Case-insensitive match against any of the given fields. */
export const matchesSearch = (
  query: string,
  ...fields: (string | null | undefined)[]
) => {
  const q = query.trim().toLowerCase();
  return !q || fields.some((field) => field?.toLowerCase().includes(q));
};

export interface CalendarEvent {
  title: string;
  jobId: string;
  contractorId: string | null;
  start: Date;
  end: Date;
}

const DEFAULT_VISIT_MS = 2 * 60 * 60 * 1000;
const OFF_CALENDAR: JobStatus[] = ["cancelled", "rejected"];

/** Calendar entries for scheduled jobs, two hours long unless a visit says otherwise. */
export const buildCalendarEvents = (
  jobs: JobRecord[],
  visits: CalendarVisit[],
): CalendarEvent[] => {
  const visitByJob = new Map(visits.map((v) => [v.jobId, v]));
  return jobs.flatMap((job) => {
    if (!job.scheduledDate || OFF_CALENDAR.includes(job.status)) return [];
    const start = new Date(
      `${job.scheduledDate}T${job.scheduledTime ?? "08:00"}:00`,
    );
    const visit = visitByJob.get(job.jobId);
    const duration = visit
      ? visit.end.getTime() - visit.start.getTime()
      : DEFAULT_VISIT_MS;
    return [
      {
        title: job.title,
        jobId: job.jobId,
        contractorId: job.contractorId,
        start,
        end: new Date(start.getTime() + duration),
      },
    ];
  });
};

/** Headline numbers for the schedule page. Weeks run Sunday to Saturday. */
export const scheduleStats = (
  events: CalendarEvent[],
  jobs: JobRecord[],
  today: string,
) => {
  const dayStart = new Date(`${today}T00:00:00`);
  const addDays = (n: number) => {
    const d = new Date(dayStart);
    d.setDate(d.getDate() + n);
    return d;
  };
  const between = (from: Date, to: Date) =>
    events.filter((e) => e.start >= from && e.start < to);
  const weekday = dayStart.getDay();

  return {
    scheduled: events.length,
    thisWeek: between(addDays(-weekday), addDays(7 - weekday)).length,
    unassigned: jobs.filter((j) => isOpenJob(j) && !j.contractorId).length,
    contractorsOutToday: new Set(
      between(dayStart, addDays(1)).flatMap((e) => e.contractorId ?? []),
    ).size,
  };
};
