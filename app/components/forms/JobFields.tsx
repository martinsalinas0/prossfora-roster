"use client";

import { useState } from "react";
import type { Customer, JobPriority } from "@/lib/types";

export const inputClass =
  "mt-1 w-full rounded-md border border-input bg-card px-2 py-1.5 text-sm font-medium text-cerulean-800 outline-none focus:ring-2 focus:ring-cerulean-400";

export const FormField = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <label className="block">
    <span className="block text-xs uppercase tracking-wide text-pacific-500">
      {label}
    </span>
    {children}
  </label>
);

/** State shared by the admin and employee job forms. */
export const useJobFields = (customers: Customer[]) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [address, setAddress] = useState("");
  const [priority, setPriority] = useState<JobPriority>("medium");

  // Fill in the customer's address, unless a different one was typed.
  const selectCustomer = (nextId: string) => {
    const addressOf = (id: string) =>
      customers.find((c) => c.customerId === id)?.address ?? "";
    if (!address.trim() || address === addressOf(customerId)) {
      setAddress(addressOf(nextId));
    }
    setCustomerId(nextId);
  };

  return {
    customers,
    title,
    setTitle,
    description,
    setDescription,
    customerId,
    selectCustomer,
    address,
    setAddress,
    priority,
    setPriority,
    isComplete: Boolean(
      title.trim() && description.trim() && customerId && address.trim(),
    ),
    values: {
      title: title.trim(),
      description: description.trim(),
      customerId,
      address: address.trim(),
      priority,
    },
  };
};

const JobFields = ({ fields }: { fields: ReturnType<typeof useJobFields> }) => (
  <>
    <FormField label="Title">
      <input
        type="text"
        required
        value={fields.title}
        onChange={(e) => fields.setTitle(e.target.value)}
        placeholder="e.g. Water heater leaking"
        className={inputClass}
      />
    </FormField>

    <FormField label="Description">
      <textarea
        required
        value={fields.description}
        onChange={(e) => fields.setDescription(e.target.value)}
        rows={3}
        placeholder="What did the customer describe?"
        className={inputClass}
      />
    </FormField>

    <FormField label="Customer">
      <select
        required
        value={fields.customerId}
        onChange={(e) => fields.selectCustomer(e.target.value)}
        className={inputClass}
      >
        <option value="">Select a customer</option>
        {fields.customers.map((c) => (
          <option key={c.customerId} value={c.customerId}>
            {c.name} ({c.customerId})
          </option>
        ))}
      </select>
    </FormField>

    <FormField label="Address">
      <input
        type="text"
        required
        value={fields.address}
        onChange={(e) => fields.setAddress(e.target.value)}
        className={inputClass}
      />
    </FormField>

    <FormField label="Priority">
      <select
        value={fields.priority}
        onChange={(e) => fields.setPriority(e.target.value as JobPriority)}
        className={inputClass}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="urgent">Urgent</option>
      </select>
    </FormField>
  </>
);

export default JobFields;
