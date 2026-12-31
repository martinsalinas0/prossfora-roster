"use client";

import SearchBar from "@/app/components/SearchBar";
import StatusBadge from "@/app/components/StatusBadge";
import Table from "@/app/components/Table";
import { formatCurrency } from "@/lib/format";
import { matchesSearch } from "@/lib/selectors";
import { useData } from "@/lib/store/DataProvider";
import type { Payment } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";

const method = (item: Payment) =>
  item.method === "card"
    ? `${item.cardBrand ?? "card"} •••• ${item.cardLast4 ?? ""}`.trim()
    : "Bank transfer";

const columns = [
  { header: "Payment", accessor: "payment" },
  { header: "Invoice", accessor: "invoice", className: "hidden md:table-cell" },
  {
    header: "Customer",
    accessor: "customer",
    className: "hidden lg:table-cell",
  },
  { header: "Method", accessor: "method", className: "hidden lg:table-cell" },
  { header: "Amount", accessor: "amount", className: "hidden md:table-cell" },
  { header: "Status", accessor: "status" },
  { header: "Actions", accessor: "actions" },
];

const renderRow = (item: Payment) => (
  <tr
    key={item.id}
    className="border-b border-border even:bg-muted/40 text-sm hover:bg-muted"
  >
    <td className="p-4">
      <h3 className="font-semibold">{item.paymentId}</h3>
      <p className="text-xs text-muted-foreground">{item.date}</p>
    </td>
    <td className="hidden md:table-cell">{item.invoiceNumber}</td>
    <td className="hidden lg:table-cell">{item.customer}</td>
    <td className="hidden lg:table-cell capitalize">{method(item)}</td>
    <td className="hidden md:table-cell font-medium">
      {formatCurrency(item.amount)}
    </td>
    <td>
      <StatusBadge status={item.status} />
    </td>
    <td>
      <Link
        href={`/admin/payments/${item.id}`}
        className="text-cerulean hover:underline"
      >
        View
      </Link>
    </td>
  </tr>
);

const PaymentsListPageForAdmin = () => {
  const { payments } = useData();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPayments = payments.filter((payment) =>
    matchesSearch(
      searchQuery,
      payment.paymentId,
      payment.invoiceNumber,
      payment.customer,
    ),
  );

  return (
    <div className="bg-card p-4 rounded-md flex-1 m-4 mt-0">
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-lg font-semibold">All Payments</h1>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search Payments"
        />
      </div>

      <Table columns={columns} renderRow={renderRow} data={filteredPayments} />
    </div>
  );
};

export default PaymentsListPageForAdmin;
