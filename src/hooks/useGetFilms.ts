import api from "@/libs/axios";
import { useQuery } from "@tanstack/react-query";

const fetchFilms = async () => {
 
  const { data } = await api.get(`/films`, {
    headers: {
      Authorization: `Bearer`,
    },
  });

  return data;
};

export const useGetFilms = () => {
  return useQuery({
    queryKey: ["films"],
    queryFn: () => fetchFilms(),
  });
};