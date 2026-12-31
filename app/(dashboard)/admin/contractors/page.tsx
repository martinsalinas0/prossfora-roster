"use client";

import SearchBar from "@/app/components/SearchBar";
import Table from "@/app/components/Table";
import { matchesSearch } from "@/lib/selectors";
import { useData } from "@/lib/store/DataProvider";
import type { Contractor } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";

const columns = [
  { header: "Info", accessor: "info" },
  {
    header: "Company",
    accessor: "company",
    className: "hidden md:table-cell",
  },
  { header: "Phone", accessor: "phone", className: "hidden lg:table-cell" },
  {
    header: "Address",
    accessor: "address",
    className: "hidden lg:table-cell",
  },

  { header: "Actions", accessor: "actions" },
];

const renderRow = (item: Contractor) => (
  <tr
    key={item.id}
    className="border-b border-border even:bg-muted/40 text-sm hover:bg-muted"
  >
    <td className="flex items-center gap-4 p-4">
      <div className="md:hidden xl:block w-10 h-10 rounded-full object-cover">
        PP
      </div>

      <div className="flex flex-col">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-xs text-muted-foreground">{item.email}</p>
      </div>
    </td>
    <td className="hidden md:table-cell">{item.company}</td>
    <td className="hidden lg:table-cell">{item.phone}</td>
    <td className="hidden lg:table-cell">{item.address}</td>

    <td>
      <Link
        href={`/admin/contractors/${item.id}`}
        className="text-cerulean hover:underline"
      >
        View
      </Link>
    </td>
  </tr>
);

const ContractorListPageForAdmin = () => {
  const { contractors } = useData();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContractors = contractors.filter((contractor) =>
    matchesSearch(
      searchQuery,
      contractor.name,
      contractor.email,
      contractor.phone,
      contractor.company,
    ),
  );

  return (
    <div className="bg-card p-4 rounded-md flex-1 m-4 mt-0">
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-lg font-semibold">
          All Contractors
        </h1>

        <div>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search Contractors"
          />
        </div>
      </div>

      <Table
        columns={columns}
        renderRow={renderRow}
        data={filteredContractors}
      />
    </div>
  );
};

export default ContractorListPageForAdmin;
