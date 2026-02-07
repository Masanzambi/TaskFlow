"use client";

import type { Task } from "@/lib/db";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export type Filters = {
  status: string;
  priority: string;
  category: string;
  search: string;
};

export function useTasks(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  if (filters.priority) params.set("priority", filters.priority);
  if (filters.category) params.set("category", filters.category);
  if (filters.search) params.set("search", filters.search);

  const { data, error, isLoading, mutate } = useSWR<Task[]>(
    `/api/tasks?${params.toString()}`,
    fetcher
  );

  return { tasks: data ?? [], error, isLoading, mutate };
}

export function useCategories() {
  const { data } = useSWR<string[]>("/api/tasks/categories", fetcher);
  return data ?? [];
}
