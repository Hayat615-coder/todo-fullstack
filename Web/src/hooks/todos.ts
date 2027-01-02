import { useQuery } from "@tanstack/react-query";
import { request } from "../lib/api.ts";
export type Todo = {
  id: number;
  title: string;
  notes: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  listId: number | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
};
type TodoFilters = {
  view: "all" | "today" | "upcoming" | "completed";
  listId: number | null;
  priority: "" | "low" | "medium" | "high";
  q: string;
  sort: "dueDate" | "priority" | "createdAt";
};
export function useTodos(filters: TodoFilters) {
  return useQuery({
    queryKey: ["todos", filters],

    queryFn: () => {
      const params = new URLSearchParams();

      params.set("view", filters.view);
      params.set("sort", filters.sort);

      if (filters.listId !== null) {
        params.set("listId", String(filters.listId));
      }

      if (filters.priority) {
        params.set("priority", filters.priority);
      }

      if (filters.q.trim()) {
        params.set("q", filters.q.trim());
      }

      return request<Todo[]>(`/todos?${params.toString()}`);
    },
  });
}
