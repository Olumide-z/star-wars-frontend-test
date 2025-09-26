import api from "@/libs/axios";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

const fetchPeople = async (page: number) => {
  const { data } = await api.get(`/people?page=${page}`, {
    headers: { Authorization: `Bearer` },
  });
  return data;
};

export const useGetPeople = (page: number) => {
  return useQuery({
    queryKey: ["people", page],
    queryFn: () => fetchPeople(page),
    placeholderData: keepPreviousData, 
  });
};
