"use client";

import Details from "@/components/resuables/Details";
import DetailsSkeleton from "@/components/resuables/DetailsSkeleton";
import Navbar from "@/components/resuables/Navbar";
import Sidebar from "@/components/resuables/Sidebar";
import { useGetSinglePeople } from "@/hooks/useGetSinglePeople";
import { useGetSingleSpecies } from "@/hooks/useGetSingleSpecies";
import { useGetSingleStarship } from "@/hooks/useGetSingleStarship";
import { useParams } from "next/navigation";
import React from "react";

const PeopleDetail = () => {
  const params = useParams();
  const id = params?.id as string;

  const { data, isLoading, error } = useGetSinglePeople(Number(id));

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
              desc1="Gender"
              info1={data?.gender}
              desc2="Year of birth"
              info2={data?.birth_year}
              desc3="Skin Color"
              info3={data?.skin_color}
              image="people.png"
              desc4="Height"
              info4={data?.height}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PeopleDetail;
