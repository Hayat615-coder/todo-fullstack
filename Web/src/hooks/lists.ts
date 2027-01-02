import { useQuery } from "@tanstack/react-query";
import { request } from "../lib/api";

export type TodoList = {
  id: number;
  name: string;
  color: "violet" | "blue" | "green" | "amber" | "rose";
  createdAt: string;
  openCount: number;
};

export function useLists() {
  return useQuery({
    queryKey: ["lists"],
    queryFn: () => request<TodoList[]>("/lists"),
  });
}
