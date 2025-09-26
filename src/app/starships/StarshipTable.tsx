import React, { useState } from "react";
import { Table } from "antd";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import SkeletonTable from "@/components/resuables/SkeletonTable";
import { useGetStarShips } from "@/hooks/useGetStarships";
import { Starship } from "@/libs/type";
import { useRouter } from "next/navigation";

const columns: ColumnsType<Starship> = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Model", dataIndex: "model", key: "model" },
  { title: "Class", dataIndex: "starship_class", key: "starship_class" },
  { title: "Passengers", dataIndex: "passengers", key: "passengers" },
  { title: "Length", dataIndex: "length", key: "length" },
  {
    title: "Films",
    dataIndex: "films",
    key: "films",
    render: (films: string[]) => {
      if (!films || films.length === 0) return "N/A";

      return (
        <span>
          {films.slice(0, 1).map((url, idx) => (
           <span
          key={idx}
          className="text-[var(--color-primary)] mr-2 no-underline"
        >
          {url}
        </span>
          ))}
          {films.length > 2 && (
            <span className="text-gray-500">+ {films.length - 2} more</span>
          )}
        </span>
      );
    },
  },
];

const StarshipTable = () => {
  const [page, setPage] = useState(1);
  const { data: starshipsData, isLoading, error } = useGetStarShips(page);
  const router = useRouter();

  if (isLoading) return <SkeletonTable rows={6} columns={6} />;
  if (error) return <p>Failed to load starships</p>;

  const data: Starship[] =
    starshipsData?.results?.map((ship, index) => {
      const id = ship.url.split("/").filter(Boolean).pop(); // "2"
      return {
        ...ship,
        id, // add extracted id
        key: String(index + 1 + (page - 1) * 10),
      };
    }) || [];

  const handleTableChange = (pagination: TablePaginationConfig) => {
    if (pagination.current) {
      setPage(pagination.current);
    }
  };

  return (
    <Table
      rowSelection={{}}
      columns={columns}
      dataSource={data}
      pagination={{
        current: page,
        pageSize: 10,
        total: starshipsData?.count || 0,
        showSizeChanger: false,
      }}
      onChange={handleTableChange}
      bordered
      scroll={{ x: "max-content" }}
      className="custom-table"
      onRow={(record: any) => ({
        onClick: () => {
          router.push(`/starships/${record.id}`);
        },
        style: { cursor: "pointer" },
      })}
    />
  );
};

export default StarshipTable;
