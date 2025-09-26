import React from "react";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useGetFilms } from "@/hooks/useGetFilms";
import SkeletonTable from "@/components/resuables/SkeletonTable";
import { useRouter } from "next/navigation";

interface DataType {
  key: string;
  filmTitle: string;
  releaseDate: string;
  director: string;
  producer: string;
  episodeId: number;
  characters: string[];
}

const columns: ColumnsType<DataType> = [
  { title: "Film Title", dataIndex: "filmTitle", key: "filmTitle" },
  { title: "Release Date", dataIndex: "releaseDate", key: "releaseDate" },
  { title: "Directors", dataIndex: "director", key: "director" },
  {
    title: "Producers",
    dataIndex: "producer",
    key: "producer",
    render: (producer: string) => {
      if (!producer) return "N/A";

      // swapi.dev returns producers as a comma-separated string
      const producers = producer.split(",").map((p) => p.trim());

      const firstTwo = producers.slice(0, 2).join(", ");
      const remaining = producers.length - 2;

      return (
        <span>
          {firstTwo}
          {remaining > 0 && (
            <span className="text-gray-500 text-sm"> +{remaining} more</span>
          )}
        </span>
      );
    },
  },
  { title: "Episode ID", dataIndex: "episodeId", key: "episodeId" },
  {
    title: "Characters",
    dataIndex: "characters",
    key: "characters",
    render: (characters: string[]) => {
      if (!characters || characters.length === 0) return "N/A";

      const firstTwo = characters.slice(0, 1).map((url, idx) => (
        <span
          key={idx}
          className="text-[var(--color-primary)] mr-2 no-underline"
        >
          {url}
        </span>
      ));

      const remaining = characters.length - 2;

      return (
        <span>
          {firstTwo}
          {remaining > 0 && (
            <span className="text-gray-500 text-sm"> +{remaining} more</span>
          )}
        </span>
      );
    },
  },
];

const FilmTable = () => {
  const { data: filmsData, isLoading, error } = useGetFilms();
  const router = useRouter();

  if (isLoading) return <SkeletonTable rows={6} columns={6} />;

  if (error) return <p>Failed to load films</p>;

  const data: DataType[] =
    filmsData?.results?.map((film: any, index: number) => {
      const id = film.url.split("/").filter(Boolean).pop();
      return {
        key: String(index + 1),
        filmTitle: film.title,
        releaseDate: film.release_date,
        director: film.director,
        producer: film.producer,
        episodeId: film.episode_id,
        characters: film.characters,
        id,
      };
    }) || [];

  return (
    <Table
      rowSelection={{}}
      columns={columns}
      dataSource={data}
      pagination={false}
      bordered
      scroll={{ x: "max-content" }}
      className="custom-table"
      onRow={(record: any) => ({
        onClick: () => {
          router.push(`/overview/${record.id}`);
        },
        style: { cursor: "pointer" },
      })}
    />
  );
};

export default FilmTable;
