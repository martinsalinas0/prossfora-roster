"use client";

import { createContext, useContext, useMemo, useState } from "react";
import {
  employeeData,
  contractorsData,
  contractorInvoicesData,
  customerInvoicesData,
  customersData,
  jobsData,
  paymentsData,
  quotesData,
} from "@/lib/data/mockData";
import { nameLookup, resolveJobs, withJobCounts } from "@/lib/selectors";
import type {
  Contractor,
  ContractorInvoice,
  Customer,
  CustomerInvoice,
  CustomerRecord,
  Employee,
  Job,
  JobRecord,
  Payment,
  Quote,
} from "@/lib/types";

interface DataContextValue {
  employees: Employee[];
  contractors: Contractor[];
  customers: Customer[];
  jobs: Job[];
  quotes: Quote[];
  customerInvoices: CustomerInvoice[];
  contractorInvoices: ContractorInvoice[];
  payments: Payment[];
  updateEmployee: (id: number, patch: Partial<Employee>) => void;
  updateContractor: (id: number, patch: Partial<Contractor>) => void;
  updateCustomer: (id: number, patch: Partial<CustomerRecord>) => void;
  updateJob: (id: number, patch: Partial<JobRecord>) => void;
  addJob: (job: Omit<JobRecord, "id" | "jobId">) => void;
}

const DataContext = createContext<DataContextValue | null>(null);

// TEMPORARY: this is an in-memory mock "database" seeded once from
// mockData.ts — state lives only for the current browser tab and resets on
// reload. Every write goes through the functions below instead of mutating
// the mockData arrays directly, so every screen reading this context sees
// the same, current data (and this is the one seam to swap for real API
// calls later).
//
// State holds records that point at people by ID. The names screens display
// are looked up here, so a rename shows everywhere at once.
export function DataProvider({ children }: { children: React.ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(employeeData);
  const [contractors, setContractors] = useState<Contractor[]>(contractorsData);
  const [customerRecords, setCustomers] =
    useState<CustomerRecord[]>(customersData);
  const [jobRecords, setJobs] = useState<JobRecord[]>(jobsData);

  const value = useMemo<DataContextValue>(() => {
    const customerName = nameLookup(customerRecords, (c) => c.customerId);
    const contractorName = nameLookup(contractors, (c) => c.contractorId);
    const employeeName = nameLookup(employees, (e) => e.employeeId);

    return {
      employees,
      contractors,
      customers: withJobCounts(customerRecords, jobRecords),
      jobs: resolveJobs(jobRecords, customerRecords, contractors, employees),
      quotes: quotesData.map((q) => ({
        ...q,
        customer: customerName(q.customerId),
        createdBy: employeeName(q.createdById),
      })),
      customerInvoices: customerInvoicesData.map((i) => ({
        ...i,
        customer: customerName(i.customerId),
      })),
      contractorInvoices: contractorInvoicesData.map((i) => ({
        ...i,
        contractor: contractorName(i.contractorId),
        approvedBy: i.approvedById && employeeName(i.approvedById),
      })),
      payments: paymentsData.map((p) => ({
        ...p,
        customer: customerName(p.customerId),
      })),
      updateEmployee: (id, patch) =>
        setEmployees((prev) =>
          prev.map((e) => (e.id === id ? { ...e, ...patch } : e)),
        ),
      updateContractor: (id, patch) =>
        setContractors((prev) =>
          prev.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        ),
      updateCustomer: (id, patch) =>
        setCustomers((prev) =>
          prev.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        ),
      updateJob: (id, patch) =>
        setJobs((prev) =>
          prev.map((j) => (j.id === id ? { ...j, ...patch } : j)),
        ),
      addJob: (job) =>
        setJobs((prev) => {
          const nextId = prev.length
            ? Math.max(...prev.map((j) => j.id)) + 1
            : 1;
          return [
            ...prev,
            { ...job, id: nextId, jobId: `JOB-${5000 + nextId - 1}` },
          ];
        }),
    };
  }, [employees, contractors, customerRecords, jobRecords]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within a DataProvider");
  return ctx;
}
