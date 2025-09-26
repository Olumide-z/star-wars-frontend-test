"use client";

import Details from "@/components/resuables/Details";
import DetailsSkeleton from "@/components/resuables/DetailsSkeleton";
import Navbar from "@/components/resuables/Navbar";
import Sidebar from "@/components/resuables/Sidebar";
import { useGetSingleSpecies } from "@/hooks/useGetSingleSpecies";
import { useGetSingleStarship } from "@/hooks/useGetSingleStarship";
import { useParams } from "next/navigation";
import React from "react";


const SpeciesDetail = () => {
  const params = useParams();
  const id = params?.id as string;

  const { data, isLoading, error } = useGetSingleSpecies(Number(id));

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
              desc1="Designation"
              info1={data?.designation}
              desc2="Language"
              info2={data?.languages || 'No language'}
              desc3="Eye Colors"
             info3={data?.eye_colors}
              image="species.png"
              desc4="Average Life Span"
              info4={data?.average_lifespan}/>
          )} 
        </div>
      </div>
    </div>
  );
};

export default SpeciesDetail;
