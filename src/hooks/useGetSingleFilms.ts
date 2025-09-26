import api from "@/libs/axios";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

const fetchSingleFilms = async (id: number) => {
  const { data } = await api.get(`/films/${id}`, {
    headers: { Authorization: `Bearer` },
  });
  return data;
};

export const useGetSingleFilms = (page: number) => {
  return useQuery({
    queryKey: ["SingleFilms", page],
    queryFn: () => fetchSingleFilms(page),
    placeholderData: keepPreviousData, 
  });
};
