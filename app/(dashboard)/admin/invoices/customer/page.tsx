"use client";

import SearchBar from "@/app/components/SearchBar";
import StatusBadge from "@/app/components/StatusBadge";
import Table from "@/app/components/Table";
import { formatCurrency } from "@/lib/format";
import { matchesSearch } from "@/lib/selectors";
import { useData } from "@/lib/store/DataProvider";
import type { CustomerInvoice } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";

const columns = [
  { header: "Invoice", accessor: "invoice" },
  { header: "Job", accessor: "job", className: "hidden md:table-cell" },
  {
    header: "Customer",
    accessor: "customer",
    className: "hidden lg:table-cell",
  },
  { header: "Total", accessor: "total", className: "hidden md:table-cell" },
  {
    header: "Due Date",
    accessor: "dueDate",
    className: "hidden lg:table-cell",
  },
  { header: "Status", accessor: "status" },
  { header: "Actions", accessor: "actions" },
];

const renderRow = (item: CustomerInvoice) => (
  <tr
    key={item.id}
    className="border-b border-border even:bg-muted/40 text-sm hover:bg-muted"
  >
    <td className="p-4">
      <h3 className="font-semibold">{item.invoiceNumber}</h3>
      <p className="text-xs text-muted-foreground">{item.jobId}</p>
    </td>
    <td className="hidden md:table-cell">{item.job}</td>
    <td className="hidden lg:table-cell">{item.customer}</td>
    <td className="hidden md:table-cell font-medium">{formatCurrency(item.total)}</td>
    <td className="hidden lg:table-cell">{item.dueDate}</td>
    <td>
      <StatusBadge status={item.status} />
    </td>
    <td>
      <Link
        href={`/admin/invoices/customer/${item.id}`}
        className="text-cerulean hover:underline"
      >
        View
      </Link>
    </td>
  </tr>
);

const CustomerInvoicesForAdminPage = () => {
  const { customerInvoices } = useData();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredInvoices = customerInvoices.filter((invoice) =>
    matchesSearch(searchQuery, invoice.invoiceNumber, invoice.customer),
  );

  return (
    <div className="bg-card p-4 rounded-md flex-1 m-4 mt-0">
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-lg font-semibold">
          Customer Invoices
        </h1>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder={"Search Invoices"}
        />
      </div>

      <Table columns={columns} renderRow={renderRow} data={filteredInvoices} />
    </div>
  );
};

export default CustomerInvoicesForAdminPage;
