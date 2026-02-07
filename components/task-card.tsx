"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Task } from "@/lib/db";
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  MoreVertical,
  Pencil,
  Trash2,
} from "lucide-react";

type TaskCardProps = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: Task["status"]) => void;
};

const statusConfig = {
  todo: {
    label: "Pendente",
    icon: Circle,
    badgeClass: "bg-muted text-muted-foreground border-border/50",
  },
  in_progress: {
    label: "Em andamento",
    icon: Clock,
    badgeClass: "bg-warning/10 text-warning border-warning/20",
  },
  done: {
    label: "Finalizada",
    icon: CheckCircle2,
    badgeClass: "bg-success/10 text-success border-success/20",
  },
};

const priorityConfig = {
  low: {
    label: "Baixa",
    badgeClass: "bg-muted text-muted-foreground border-border/50",
  },
  medium: {
    label: "Normal",
    badgeClass: "bg-primary/10 text-primary border-primary/20",
  },
  high: {
    label: "Urgente",
    badgeClass: "bg-destructive/10 text-destructive border-destructive/20",
  },
};

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}

function isOverdue(dateStr: string | null) {
  if (!dateStr) return false;
  return new Date(dateStr) < new Date(new Date().toDateString());
}

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskCardProps) {
  const statusInfo = statusConfig[task.status];
  const priorityInfo = priorityConfig[task.priority];
  const StatusIcon = statusInfo.icon;
  const overdue = task.status !== "done" && isOverdue(task.due_date);

  return (
    <div className="group flex items-start gap-3 rounded-xl border border-border/50 bg-card/80 p-4 transition-all hover:border-primary/30 hover:bg-card">
      <button
        type="button"
        onClick={() => {
          const nextStatus: Record<Task["status"], Task["status"]> = {
            todo: "in_progress",
            in_progress: "done",
            done: "todo",
          };
          onStatusChange(task.id, nextStatus[task.status]);
        }}
        className="mt-0.5 shrink-0 text-muted-foreground transition-colors hover:text-primary"
        aria-label={`Alterar status de ${task.title}`}
      >
        <StatusIcon className="h-5 w-5" />
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={`font-medium leading-snug ${
              task.status === "done"
                ? "text-muted-foreground line-through"
                : "text-card-foreground"
            }`}
          >
            {task.title}
          </h3>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
              >
                <MoreVertical className="h-4 w-4" />
                <span className="sr-only">Acoes</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(task)}>
                <Pencil className="mr-2 h-4 w-4" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onDelete(task.id)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Remover
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {task.description && (
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {task.description}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge variant="outline" className={statusInfo.badgeClass}>
            {statusInfo.label}
          </Badge>
          <Badge variant="outline" className={priorityInfo.badgeClass}>
            {priorityInfo.label}
          </Badge>
          {task.category && (
            <Badge
              variant="outline"
              className="border-border/50 text-muted-foreground"
            >
              {task.category}
            </Badge>
          )}
          {task.due_date && (
            <span
              className={`inline-flex items-center gap-1 text-xs ${
                overdue
                  ? "font-semibold text-destructive"
                  : "text-muted-foreground"
              }`}
            >
              <Calendar className="h-3 w-3" />
              {formatDate(task.due_date)}
              {overdue && " - atrasada"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
