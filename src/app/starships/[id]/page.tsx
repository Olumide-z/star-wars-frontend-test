"use client";

import Details from "@/components/resuables/Details";
import DetailsSkeleton from "@/components/resuables/DetailsSkeleton";
import Navbar from "@/components/resuables/Navbar";
import Sidebar from "@/components/resuables/Sidebar";
import { useGetSingleStarship } from "@/hooks/useGetSingleStarship";
import { useParams } from "next/navigation";
import React from "react";

const StarshipDetail = () => {
  const params = useParams();
  const id = params?.id as string;

  const { data, isLoading, error } = useGetSingleStarship(Number(id));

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
              title={data?.name}
              desc1="Model"
              info1={data?.model}
              desc2="Passengers"
              info2={data?.passengers}
              desc3="Pilots"
              info3={
                data?.pilots.length
                  ? data.pilots.map((pilot: any, index: any) => (
                      <span key={index}>{pilot}, </span>
                    ))
                  : "No pilots"
              }
              image="starship.png"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default StarshipDetail;
