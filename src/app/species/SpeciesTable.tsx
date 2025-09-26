"use client";

import React, { useState } from "react";
import { Table } from "antd";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import SkeletonTable from "@/components/resuables/SkeletonTable";
import { useRouter } from "next/navigation";
import { useGetSpecies } from "@/hooks/useGetSpecies";

interface Species {
  name: string;
  classification: string;
  eye_colors: string;
  hair_colors: string;
  average_height: string;
  created: string;
  url: string;
  id: string;
  key: string;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

const columns: ColumnsType<Species> = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Classification", dataIndex: "classification", key: "classification" },
  { title: "Eye Colors", dataIndex: "eye_colors", key: "eye_colors" },
  { title: "Hair Colors", dataIndex: "hair_colors", key: "hair_colors" },
  { title: "Average Height", dataIndex: "average_height", key: "average_height" },
  {
    title: "Created",
    dataIndex: "created",
    key: "created",
    render: (value: string) => formatDate(value),
  },
];

const SpeciesTable = () => {
  const [page, setPage] = useState(1);
  const { data: speciesData, isLoading, error } = useGetSpecies(page);
  const router = useRouter();

  if (isLoading) return <SkeletonTable rows={6} columns={6} />;
  if (error) return <p>Failed to load species</p>;

  const data: Species[] =
    speciesData?.results?.map((species: any, index: number) => {
      const id = species.url.split("/").filter(Boolean).pop();
      return {
        ...species,
        id,
        key: String(index + 1 + (page - 1) * 10),
      };
    }) || [];

  const handleTableChange = (pagination: TablePaginationConfig) => {
    if (pagination.current) {
      setPage(pagination.current);
    }
  };

  return (
    <Table<Species>
      rowSelection={{}}
      columns={columns}
      dataSource={data}
      pagination={{
        current: page,
        pageSize: 10,
        total: speciesData?.count || 0,
        showSizeChanger: false,
      }}
      onChange={handleTableChange}
      bordered
      scroll={{ x: "max-content" }}
      className="custom-table"
      onRow={(record) => ({
        onClick: () => {
          router.push(`/species/${record.id}`);
        },
        style: { cursor: "pointer" },
      })}
    />
  );
};

export default SpeciesTable;
