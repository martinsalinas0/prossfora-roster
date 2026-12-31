"use client";

import Link from "next/link";
import Table from "@/app/components/Table";
import { matchesSearch } from "@/lib/selectors";
import { useData } from "@/lib/store/DataProvider";
import type { Customer } from "@/lib/types";
import SearchBar from "@/app/components/SearchBar";
import { useState } from "react";

const columns = [
  {
    header: "Info",
    accessor: "info",
  },
  {
    header: "Customer ID",
    accessor: "customerId",
    className: "hidden md:table-cell",
  },
  {
    header: "Phone",
    accessor: "phone",
    className: "hidden lg:table-cell",
  },
  {
    header: "Address",
    accessor: "address",
    className: "hidden lg:table-cell",
  },
  {
    header: "Jobs",
    accessor: "jobCount",
    className: "hidden md:table-cell",
  },
  {
    header: "Actions",
    accessor: "action",
  },
];

const renderRow = (item: Customer) => (
  <tr
    key={item.id}
    className="border-b border-border even:bg-muted/40 text-sm hover:bg-muted"
  >
    <td className="flex items-center gap-4 p-4">
      <div className="flex flex-col">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-xs text-muted-foreground">{item.email}</p>
      </div>
    </td>
    <td className="hidden md:table-cell">{item.customerId}</td>
    <td className="hidden lg:table-cell">{item.phone}</td>
    <td className="hidden lg:table-cell">{item.address}</td>
    <td className="hidden md:table-cell">{item.jobCount}</td>
    <td>
      <Link
        href={`/admin/customers/${item.id}`}
        className="text-cerulean hover:underline"
      >
        View
      </Link>
    </td>
  </tr>
);

export default function CustomerListPage() {
  const { customers } = useData();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCustomers = customers.filter((customer) =>
    matchesSearch(
      searchQuery,
      customer.name,
      customer.email,
      customer.address,
      customer.customerId,
    ),
  );

  return (
    <div className="bg-card p-4 rounded-md flex-1 m-4 mt-0">
      <div className="flex items-center justify-between gap-4">
        <h1 className="hidden md:block text-lg font-semibold">All Customers</h1>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search customers..."
          className="md:w-64"
        />
      </div>

      <Table columns={columns} renderRow={renderRow} data={filteredCustomers} />
    </div>
  );
}
