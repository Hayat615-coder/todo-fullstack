import { create } from "zustand";

type View = "all" | "today" | "upcoming" | "completed";
type Priority = "" | "low" | "medium" | "high";
type Sort = "dueDate" | "priority" | "createdAt";
type DialogType =
  | "newTodo"
  | "editTodo"
  | "newList"
  | "editList"
  | "deleteTodo"
  | "deleteList"
  | "clearCompleted";
type Tone = "success" | "error";
interface UiState {
  view: View;
  listId: number | null;
  search: string;
  priority: Priority;
  sort: Sort;
  dialog: { type: DialogType; id?: number } | null;
  toast: { message: string; tone: Tone } | null;

  showView: (view: View) => void;
  showList: (id: number) => void;
  setSearch: (text: string) => void;
  setPriority: (priority: Priority) => void;
  setSort: (sort: Sort) => void;
  clearFilters: () => void;

  openDialog: (type: DialogType, id?: number) => void;
  closeDialog: () => void;

  showToast: (message: string, tone: Tone) => void;
  hideToast: () => void;
}
let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useUi = create<UiState>((set) => ({
  view: "all",
  listId: null,
  search: "",
  priority: "",
  sort: "dueDate",
  dialog: null,
  toast: null,

  showView: (view) => set({ view, listId: null }),

  showList: (listId) => set({ listId, view: "all" }),

  setSearch: (search) => set({ search }),

  setPriority: (priority) => set({ priority }),

  setSort: (sort) => set({ sort }),

  clearFilters: () => set({ search: "", priority: "" }),

  openDialog: (type, id) => set({ dialog: { type, id } }),

  closeDialog: () => set({ dialog: null }),

  showToast: (message, tone) => {
    clearTimeout(toastTimer);
    set({ toast: { message, tone } });

    toastTimer = setTimeout(() => {
      set({ toast: null });
    }, 4000);
  },

  hideToast: () => {
    clearTimeout(toastTimer);
    set({ toast: null });
  },
}));
