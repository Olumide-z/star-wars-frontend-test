"use client";

import Details from "@/components/resuables/Details";
import DetailsSkeleton from "@/components/resuables/DetailsSkeleton";
import Navbar from "@/components/resuables/Navbar";
import Sidebar from "@/components/resuables/Sidebar";
import { useGetSingleFilms } from "@/hooks/useGetSingleFilms";
import { useParams } from "next/navigation";
import React from "react";

const FilmDetail = () => {
  const params = useParams();
  const id = params?.id as string;

  const { data, isLoading, error } = useGetSingleFilms(Number(id));

  if (error) return <p>Failed to load starship</p>;

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      <div className="flex-1 md:ml-64">
        <Navbar />

        <div className="p-6">
          {isLoading ? (
            <DetailsSkeleton />
          ) : (
            <Details
              title={data?.title}
              desc1="Director"
              info1={data?.director}
              desc2="Producer"
              info2={data?.producer}
              desc3="Release Date"
              info3={data?.release_date}
              image="films.png"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default FilmDetail;
