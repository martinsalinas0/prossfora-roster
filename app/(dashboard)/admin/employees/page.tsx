"use client";

import SearchBar from "@/app/components/SearchBar";
import Table from "@/app/components/Table";
import { matchesSearch } from "@/lib/selectors";
import { useData } from "@/lib/store/DataProvider";
import type { Employee } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";

const columns = [
  { header: "Info", accessor: "info" },
  {
    header: "Employee ID",
    accessor: "employeeId",
    className: "hidden md:table-cell",
  },
  {
    header: "Phone",
    accessor: "phone",
    className: "hidden lg:table-cell",
  },
  {
    header: "Actions",
    accessor: "actions",
  },
];

const renderRow = (item: Employee) => (
  <tr
    className="border-b border-border even:bg-muted/40 text-sm hover:bg-muted"
    key={item.id}
  >
    <td className="flex items-center gap-4 p-4">
      <div className="flex flex-col">
        <h3 className="font-semibold">{item.name}</h3>
      </div>
    </td>
    <td className="hidden md:table-cell">{item.employeeId}</td>
    <td className="hidden lg:table-cell">{item.phone}</td>
    <td>
      <Link
        href={`/admin/employees/${item.id}`}
        className="text-cerulean hover:underline"
      >
        View
      </Link>
    </td>
  </tr>
);

const EmployeesPage = () => {
  const { employees } = useData();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEmployees = employees.filter((employee) =>
    matchesSearch(
      searchQuery,
      employee.name,
      employee.employeeId,
      employee.phone,
    ),
  );

  return (
    <div className="bg-card p-4 rounded-md flex-1 m-4 mt-0">
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-lg font-semibold">All Employees</h1>
        <div>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search Employees..."
          />
        </div>
      </div>

      <Table columns={columns} renderRow={renderRow} data={filteredEmployees} />
    </div>
  );
};

export default EmployeesPage;
