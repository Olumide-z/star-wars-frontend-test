import api from "@/libs/axios";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

const fetchSpecies = async (page: number) => {
  const { data } = await api.get(`/species?page=${page}`, {
    headers: { Authorization: `Bearer` },
  });
  return data;
};

export const useGetSpecies = (page: number) => {
  return useQuery({
    queryKey: ["species", page],
    queryFn: () => fetchSpecies(page),
    placeholderData: keepPreviousData, 
  });
};
