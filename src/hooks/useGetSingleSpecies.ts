import api from "@/libs/axios";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

const fetchSingleSpecies = async (id: number) => {
  const { data } = await api.get(`/species/${id}`, {
    headers: { Authorization: `Bearer` },
  });
  return data;
};

export const useGetSingleSpecies = (page: number) => {
  return useQuery({
    queryKey: ["singleSpecies", page],
    queryFn: () => fetchSingleSpecies(page),
    placeholderData: keepPreviousData, 
  });
};
