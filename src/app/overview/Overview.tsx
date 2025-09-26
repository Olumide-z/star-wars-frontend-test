"use client";

import Navbar from "@/components/resuables/Navbar";
import Sidebar from "@/components/resuables/Sidebar";
import Widget, { WidgetSkeleton } from "@/components/Widget";
import FilmTable from "./FilmTable";

import { useGetFilms } from "@/hooks/useGetFilms";
import { useGetPeople } from "@/hooks/useGetPeople";
import { useGetSpecies } from "@/hooks/useGetSpecies";
import { useGetStarShips } from "@/hooks/useGetStarships";

export default function Overview() {
  const { data: filmsData, isLoading: filmsLoading } = useGetFilms();
  const { data: peopleData, isLoading: peopleLoading } = useGetPeople(1);
  const { data: speciesData, isLoading: speciesLoading } = useGetSpecies(1);
  const { data: starshipsData, isLoading: starshipsLoading } = useGetStarShips(1);

  return (
    <div className="min-h-screen bg-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 md:ml-64">
        {/* Header */}
        <Navbar />

        {/* Cards */}
        <section className="flex items-center md:gap-8 gap-4 flex-wrap p-6 mt-4">
          {filmsLoading ? (
            <WidgetSkeleton />
          ) : (
            <Widget
              title="Films"
              number={filmsData?.count ?? 0}
              iconColor="text-[#A9FFE0] w-[27px] h-[26px]"
            />
          )}

          {starshipsLoading ? (
            <WidgetSkeleton />
          ) : (
            <Widget
              title="Starships"
              number={starshipsData?.count ?? 0}
              iconColor="text-[#A9C1FF] w-[27px] h-[26px]"
            />
          )}

          {peopleLoading ? (
            <WidgetSkeleton />
          ) : (
            <Widget
              title="People"
              number={peopleData?.count ?? 0}
              iconColor="text-[#FFA9EC] w-[27px] h-[26px]"
            />
          )}

          {speciesLoading ? (
            <WidgetSkeleton />
          ) : (
            <Widget
              title="Species"
              number={speciesData?.count ?? 0}
              iconColor="text-[#FDFFA9] w-[27px] h-[26px]"
            />
          )}
        </section>

        <h3 className="p-6 text-[#A4A7B7]">Films</h3>
        {/* Table */}
        <div className="px-6 pb-12 max-w-[1300px] overflow-x-auto">
          <FilmTable />
        </div>
      </div>
    </div>
  );
}
