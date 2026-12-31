"use client";

import DetailField from "@/app/components/DetailField";
import StatusBadge from "@/app/components/StatusBadge";
import { formatCurrency } from "@/lib/format";
import { useData } from "@/lib/store/DataProvider";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";

const ContractorInvoiceDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { contractorInvoices } = useData();
  const invoice = contractorInvoices.find((i) => i.id === Number(id));

  if (!invoice) notFound();

  const labor =
    invoice.payType === "hourly"
      ? `${formatCurrency(invoice.hourlyRate)}/hr × ${invoice.hoursWorked ?? "—"} hrs`
      : `${formatCurrency(invoice.flatRate)} (flat)`;

  return (
    <div className="p-6 space-y-6">
      <Link
        href="/admin/invoices/contractor"
        className="inline-flex items-center gap-1 text-sm text-pacific-600 hover:text-olive-700 transition-colors"
      >
        ← Back to contractor invoices
      </Link>

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="h-2 bg-linear-to-r from-cerulean via-pacific to-olive" />
        <div className="p-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-cerulean">
              {invoice.invoiceNumber}
            </h1>
            <p className="mt-1 text-pacific-600">{invoice.job}</p>
          </div>
          <StatusBadge status={invoice.status} />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border bg-cerulean-50/60 px-6 py-4">
          <h2 className="font-semibold text-cerulean">Details</h2>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 p-6 text-sm">
          <DetailField
            label="Contractor"
            value={invoice.contractor}
            accent="cerulean"
          />
          <DetailField label="Job ID" value={invoice.jobId} accent="yarrow" />
          <DetailField label="Labor" value={labor} accent="olive" />
          <DetailField
            label="Total"
            value={formatCurrency(invoice.total)}
            accent="pacific"
          />
          <DetailField
            label="Submitted"
            value={invoice.submittedDate}
            accent="cerulean"
          />
          <DetailField
            label="Approved By"
            value={invoice.approvedBy ?? "—"}
            accent="yarrow"
          />
          {invoice.rejectionReason && (
            <DetailField
              label="Rejection Reason"
              value={invoice.rejectionReason}
              accent="yarrow"
              span
            />
          )}
        </dl>
      </div>
    </div>
  );
};

export default ContractorInvoiceDetailsPage;
