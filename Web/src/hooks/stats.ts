import { useQuery } from "@tanstack/react-query";
import { request } from "../lib/api";

export type TodoStats = {
  total: number;
  open: number;
  completed: number;
  today: number;
  upcoming: number;
  overdue: number;
};

export function useStats() {
  return useQuery({
    queryKey: ["stats"],
    queryFn: () => request<TodoStats>("/stats"),
  });
}
