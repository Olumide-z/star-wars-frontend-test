"use client";

import React, { useState } from "react";
import { Table } from "antd";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import SkeletonTable from "@/components/resuables/SkeletonTable";
import { useRouter } from "next/navigation";
import { useGetPeople } from "@/hooks/useGetPeople";

interface Person {
  name: string;
  birth_year: string;
  gender: string;
  hair_color: string;
  height: string;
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

const columns: ColumnsType<Person> = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Birth Year", dataIndex: "birth_year", key: "birth_year" },
  { title: "Gender", dataIndex: "gender", key: "gender" },
  { title: "Hair Color", dataIndex: "hair_color", key: "hair_color" },
  { title: "Height", dataIndex: "height", key: "height" },
  { 
    title: "Created", 
    dataIndex: "created", 
    key: "created",
    render: (value: string) => formatDate(value),
  },
];

const PeopleTable = () => {
  const [page, setPage] = useState(1);
  const { data: peopleData, isLoading, error } = useGetPeople(page);
  const router = useRouter();

  if (isLoading) return <SkeletonTable rows={6} columns={6} />;
  if (error) return <p>Failed to load people</p>;

  const data: Person[] =
    peopleData?.results?.map((person: any, index: number) => {
      const id = person.url.split("/").filter(Boolean).pop();
      return {
        ...person,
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
    <Table<Person>
      rowSelection={{}}
      columns={columns}
      dataSource={data}
      pagination={{
        current: page,
        pageSize: 10,
        total: peopleData?.count || 0,
        showSizeChanger: false,
      }}
      onChange={handleTableChange}
      bordered
      scroll={{ x: "max-content" }}
      className="custom-table"
      onRow={(record) => ({
        onClick: () => {
          router.push(`/people/${record.id}`);
        },
        style: { cursor: "pointer" },
      })}
    />
  );
};

export default PeopleTable;
