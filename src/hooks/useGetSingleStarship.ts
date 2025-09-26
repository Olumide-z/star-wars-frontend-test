import api from "@/libs/axios";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

const fetchSingleStarship = async (id: number) => {
  const { data } = await api.get(`/starships/${id}`, {
    headers: { Authorization: `Bearer` },
  });
  return data;
};

export const useGetSingleStarship = (page: number) => {
  return useQuery({
    queryKey: ["singleStarship", page],
    queryFn: () => fetchSingleStarship(page),
    placeholderData: keepPreviousData, 
  });
};
