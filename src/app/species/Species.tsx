import Navbar from "@/components/resuables/Navbar";
import React from "react";
import SpeciesTable from "./SpeciesTable";
import Sidebar from "@/components/resuables/Sidebar";

const Species = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 md:ml-64">
        {/* Header */}
        <Navbar />

        <h3 className="p-6 text-[#A4A7B7]">Species</h3>
        {/* Table */}
        <div className="px-6 max-w-[1300px] overflow-x-auto">
          <SpeciesTable />
        </div>
      </div>
    </div>
  );
};

export default Species;
