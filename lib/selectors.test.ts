import { describe, expect, it } from "vitest";
import {
  calendarVisits,
  contractorInvoicesData,
  contractorsData,
  customerInvoicesData,
  customersData,
  employeeData,
  jobsData,
  paymentsData,
  quotesData,
} from "./data/mockData";
import { formatCurrency, toLocalISODate } from "./format";
import {
  balanceDue,
  buildCalendarEvents,
  isOpenJob,
  matchesSearch,
  resolveJobs,
  revenueForMonth,
  scheduleStats,
  withJobCounts,
} from "./selectors";
import type { JobRecord } from "./types";

const job = (patch: Partial<JobRecord>): JobRecord => ({
  ...jobsData[0],
  contractorId: null,
  scheduledDate: null,
  scheduledTime: null,
  status: "open",
  ...patch,
});

describe("money", () => {
  it("leaves paid and draft invoices out of the balance due", () => {
    expect(
      balanceDue([
        { status: "sent", total: 100 },
        { status: "overdue", total: 50.5 },
        { status: "paid", total: 1000 },
        { status: "draft", total: 2000 },
      ]),
    ).toBe(150.5);
  });

  it("only counts settled payments from the same month and year", () => {
    expect(
      revenueForMonth(
        [
          { status: "succeeded", date: "2026-08-01", amount: 10 },
          { status: "processed", date: "2026-08-31", amount: 5 },
          { status: "failed", date: "2026-08-15", amount: 100 },
          { status: "succeeded", date: "2026-07-31", amount: 100 },
          { status: "succeeded", date: "2025-08-15", amount: 100 },
        ],
        "2026-08-20",
      ),
    ).toBe(15);
  });

  it("formats currency with two decimals and a dash for missing values", () => {
    expect(formatCurrency(1431.07)).toBe("$1,431.07");
    expect(formatCurrency(325)).toBe("$325.00");
    expect(formatCurrency(null)).toBe("—");
  });
});

describe("jobs", () => {
  it.each(["completed", "paid", "cancelled", "rejected"] as const)(
    "treats %s jobs as closed",
    (status) => expect(isOpenJob({ status })).toBe(false),
  );

  it("treats in-progress jobs as open", () => {
    expect(isOpenJob({ status: "in_progress" })).toBe(true);
  });

  it("keeps jobs attached to a customer after a rename", () => {
    const { customerId } = jobsData[0];
    const renamed = customersData.map((c) =>
      c.customerId === customerId ? { ...c, name: "New Name" } : c,
    );
    const [first] = resolveJobs(
      jobsData,
      renamed,
      contractorsData,
      employeeData,
    );
    expect(first.customer).toBe("New Name");
  });

  it("counts jobs from the job list", () => {
    const counted = withJobCounts(customersData, jobsData);
    expect(counted.reduce((n, c) => n + c.jobCount, 0)).toBe(jobsData.length);
  });
});

describe("search", () => {
  it("ignores case, including in ID codes", () => {
    expect(matchesSearch("inv-2026", "INV-2026-2000")).toBe(true);
    expect(matchesSearch("EMP-1", "EMP-1000")).toBe(true);
    expect(matchesSearch("smith", "INV-2026-2000", null)).toBe(false);
  });
});

describe("dates and schedule", () => {
  it("uses the local date late in the evening", () => {
    expect(toLocalISODate(new Date(2026, 0, 5, 23, 30))).toBe("2026-01-05");
  });

  it("adds newly scheduled jobs and skips cancelled ones", () => {
    const events = buildCalendarEvents(
      [
        job({ scheduledDate: "2026-08-19", scheduledTime: "11:00" }),
        job({ scheduledDate: "2026-08-19", status: "cancelled" }),
        job({}),
      ],
      [],
    );
    expect(events).toHaveLength(1);
    expect(events[0].start).toEqual(new Date(2026, 7, 19, 11, 0));
    expect(events[0].end).toEqual(new Date(2026, 7, 19, 13, 0));
  });

  it("shows every mock visit at its job's scheduled time", () => {
    const events = buildCalendarEvents(jobsData, calendarVisits);
    for (const visit of calendarVisits) {
      expect(events).toContainEqual(expect.objectContaining({ ...visit }));
    }
  });

  it("counts this week, today and unassigned jobs", () => {
    // 2026-08-19 is a Wednesday; its week runs Aug 16 to Aug 22.
    const jobs = [
      job({ scheduledDate: "2026-08-19", contractorId: "CON-2000" }),
      job({ scheduledDate: "2026-08-19", contractorId: "CON-2000" }),
      job({ scheduledDate: "2026-08-16", contractorId: "CON-2001" }),
      job({ scheduledDate: "2026-08-23", contractorId: "CON-2001" }),
      job({}),
      job({ status: "paid" }),
    ];
    expect(
      scheduleStats(buildCalendarEvents(jobs, []), jobs, "2026-08-19"),
    ).toEqual({
      scheduled: 4,
      thisWeek: 3,
      unassigned: 1,
      contractorsOutToday: 1,
    });
  });
});

describe("mock data", () => {
  it("only references people who exist", () => {
    const customers = new Set(customersData.map((c) => c.customerId));
    const contractors = new Set(contractorsData.map((c) => c.contractorId));
    const employees = new Set(employeeData.map((e) => e.employeeId));

    for (const r of [
      ...jobsData,
      ...quotesData,
      ...customerInvoicesData,
      ...paymentsData,
    ]) {
      expect(customers).toContain(r.customerId);
    }
    for (const r of [...jobsData, ...contractorInvoicesData]) {
      if (r.contractorId) expect(contractors).toContain(r.contractorId);
    }
    for (const r of [...jobsData, ...quotesData]) {
      expect(employees).toContain(r.createdById);
    }
  });
});
