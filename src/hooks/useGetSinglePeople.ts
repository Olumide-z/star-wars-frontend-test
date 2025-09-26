import api from "@/libs/axios";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

const fetchSinglePeople = async (id: number) => {
  const { data } = await api.get(`/people/${id}`, {
    headers: { Authorization: `Bearer` },
  });
  return data;
};

export const useGetSinglePeople = (page: number) => {
  return useQuery({
    queryKey: ["singlePeople", page],
    queryFn: () => fetchSinglePeople(page),
    placeholderData: keepPreviousData, 
  });
};
