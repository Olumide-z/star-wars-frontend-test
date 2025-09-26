"use client";

import Navbar from "@/components/resuables/Navbar";
import Sidebar from "@/components/resuables/Sidebar";
import PeopleTable from "./PeopleTable";

export default function People() {
  return (
    <div className="min-h-screen bg-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 md:ml-64">
        {/* Header */}
        <Navbar />

        <h3 className="p-6 text-[#A4A7B7]">People</h3>
        {/* Table */}
        <div className="px-6 max-w-[1300px] overflow-x-auto">
            <PeopleTable />
        </div>
      </div>
    </div>
  );
}
