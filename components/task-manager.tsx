"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { StatsBar } from "@/components/stats-bar";
import { TaskFilters } from "@/components/task-filters";
import { TaskList } from "@/components/task-list";
import { TaskDialog } from "@/components/task-dialog";
import { useTasks, type Filters } from "@/hooks/use-tasks";
import type { Task } from "@/lib/db";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export function TaskManager() {
  const [filters, setFilters] = useState<Filters>({
    status: "all",
    priority: "all",
    category: "all",
    search: "",
  });
  const { tasks, isLoading, mutate } = useTasks(filters);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleCreate = useCallback(() => {
    setEditingTask(null);
    setDialogOpen(true);
  }, []);

  const handleEdit = useCallback((task: Task) => {
    setEditingTask(task);
    setDialogOpen(true);
  }, []);

  const handleSave = useCallback(
    async (data: Partial<Task>) => {
      if (editingTask) {
        const res = await fetch(`/api/tasks/${editingTask.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) {
          toast.error("Erro ao atualizar tarefa");
          return;
        }
        toast.success("Tarefa atualizada com sucesso");
      } else {
        const res = await fetch("/api/tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) {
          toast.error("Erro ao criar tarefa");
          return;
        }
        toast.success("Tarefa criada com sucesso");
      }
      mutate();
    },
    [editingTask, mutate]
  );

  const handleDelete = useCallback(
    async (id: number) => {
      const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
      if (!res.ok) {
        toast.error("Erro ao excluir tarefa");
        return;
      }
      toast.success("Tarefa excluida com sucesso");
      mutate();
    },
    [mutate]
  );

  const handleStatusChange = useCallback(
    async (id: number, status: Task["status"]) => {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        toast.error("Erro ao atualizar status");
        return;
      }
      const statusLabels = {
        todo: "A Fazer",
        in_progress: "Em Progresso",
        done: "Concluida",
      };
      toast.success(`Status alterado para "${statusLabels[status]}"`);
      mutate();
    },
    [mutate]
  );

  return (
    <div className="flex flex-col gap-6">
      <StatsBar tasks={tasks} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <TaskFilters filters={filters} onFilterChange={setFilters} />
        </div>
        <Button onClick={handleCreate} className="shrink-0">
          <Plus className="mr-2 h-4 w-4" />
          Nova Tarefa
        </Button>
      </div>

      <TaskList
        tasks={tasks}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />

      <TaskDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        task={editingTask}
        onSave={handleSave}
      />
    </div>
  );
}
