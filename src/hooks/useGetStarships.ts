import api from "@/libs/axios";
import { StarshipResponse } from "@/libs/type";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

const fetchStarShips = async (page: number): Promise<StarshipResponse> => {
  const { data } = await api.get(`/starships?page=${page}`, {
    headers: { Authorization: `Bearer` },
  });
  return data;
};

export const useGetStarShips = (page: number) => {
  return useQuery<StarshipResponse>({
    queryKey: ["starships", page],
    queryFn: () => fetchStarShips(page),
    placeholderData: keepPreviousData, 
  });
};
