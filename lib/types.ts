export type PersonStatus = "active" | "inactive";
export type EmployeeRole = "admin" | "manager" | "employee";

export interface Employee {
  id: number;
  employeeId: string;
  name: string;
  email: string;
  photo: string;
  phone: string;
  role: EmployeeRole;
  status: PersonStatus;
  lastLogin: string;
  address: string;
}

export interface Contractor {
  id: number;
  contractorId: string;
  name: string;
  company: string | null;
  email: string;
  photo: string;
  phone: string;
  trades: string[];
  hourlyRate: number;
  flatRate: number;
  status: PersonStatus;
  verified: boolean;
  address: string;
}

export type JobStatus =
  | "pending"
  | "open"
  | "needs_quote"
  | "quote_pending"
  | "quote_rejected"
  | "approved"
  | "rejected"
  | "in_progress"
  | "completed"
  | "paid"
  | "cancelled";
export type JobPriority = "low" | "medium" | "high" | "urgent";
export type PayType = "hourly" | "flat";
export type QuoteStatus = "draft" | "sent" | "viewed" | "approved" | "rejected";
export type CustomerInvoiceStatus =
  "draft" | "sent" | "viewed" | "paid" | "overdue";
export type ContractorInvoiceStatus =
  "pending" | "approved" | "rejected" | "processed";
export type PaymentStatus =
  "pending" | "succeeded" | "processed" | "failed" | "refunded";

// "Record" types are what gets stored: people are referenced by ID, so
// renaming someone never disconnects their work. The matching types without
// the suffix add the looked-up names for display (see lib/selectors.ts).

export interface CustomerRecord {
  id: number;
  customerId: string;
  name: string;
  email: string;
  photo: string;
  phone: string;
  address: string;
  status: PersonStatus;
  since: string;
}

export interface Customer extends CustomerRecord {
  jobCount: number;
}

export interface JobRecord {
  id: number;
  jobId: string;
  title: string;
  description: string;
  customerId: string;
  contractorId: string | null;
  address: string;
  status: JobStatus;
  priority: JobPriority;
  payType: PayType | null;
  hoursWorked: number | null;
  scheduledDate: string | null;
  scheduledTime: string | null;
  completedDate: string | null;
  createdById: string;
  createdDate: string;
  cancellationReason: string | null;
  reviewedById: string | null;
  rejectionReason: string | null;
}

export interface Job extends JobRecord {
  customer: string;
  contractor: string | null;
  createdBy: string;
  reviewedBy: string | null;
}

export interface QuoteRecord {
  id: number;
  quoteNumber: string;
  job: string;
  jobId: string;
  customerId: string;
  hourlyRate: number | null;
  estimatedHours: number | null;
  flatAmount: number | null;
  materialsCost: number | null;
  subtotal: number;
  taxAmount: number;
  total: number;
  status: QuoteStatus;
  validUntil: string;
  sentDate: string | null;
  createdById: string;
  createdDate: string;
}

export interface Quote extends QuoteRecord {
  customer: string;
  createdBy: string;
}

export interface CustomerInvoiceRecord {
  id: number;
  invoiceNumber: string;
  job: string;
  jobId: string;
  customerId: string;
  subtotal: number;
  taxAmount: number;
  total: number;
  status: CustomerInvoiceStatus;
  dueDate: string;
  sentDate: string | null;
  paidDate: string | null;
  paymentMethod: string | null;
}

export interface CustomerInvoice extends CustomerInvoiceRecord {
  customer: string;
}

export interface ContractorInvoiceRecord {
  id: number;
  invoiceNumber: string;
  job: string;
  jobId: string;
  contractorId: string;
  payType: PayType;
  hourlyRate: number | null;
  hoursWorked: number | null;
  flatRate: number | null;
  total: number;
  status: ContractorInvoiceStatus;
  rejectionReason: string | null;
  approvedById: string | null;
  submittedDate: string;
}

export interface ContractorInvoice extends ContractorInvoiceRecord {
  contractor: string;
  approvedBy: string | null;
}

export interface PaymentRecord {
  id: number;
  paymentId: string;
  invoiceNumber: string;
  customerId: string;
  amount: number;
  status: PaymentStatus;
  method: string;
  cardBrand: string | null;
  cardLast4: string | null;
  failureReason: string | null;
  refundedAmount: number | null;
  date: string;
}

export interface Payment extends PaymentRecord {
  customer: string;
}

export interface CalendarVisit {
  jobId: string;
  start: Date;
  end: Date;
}
