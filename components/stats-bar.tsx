"use client";

import type { Task } from "@/lib/db";
import { CheckCircle2, Circle, Clock, LayoutGrid } from "lucide-react";

type StatsBarProps = {
  tasks: Task[];
};

export function StatsBar({ tasks }: StatsBarProps) {
  const total = tasks.length;
  const todo = tasks.filter((t) => t.status === "todo").length;
  const inProgress = tasks.filter((t) => t.status === "in_progress").length;
  const done = tasks.filter((t) => t.status === "done").length;

  const stats = [
    {
      label: "Total",
      value: total,
      icon: LayoutGrid,
      iconColor: "text-primary",
      ringColor: "ring-primary/20",
      bgIcon: "bg-primary/10",
    },
    {
      label: "Pendentes",
      value: todo,
      icon: Circle,
      iconColor: "text-muted-foreground",
      ringColor: "ring-muted-foreground/20",
      bgIcon: "bg-muted",
    },
    {
      label: "Em andamento",
      value: inProgress,
      icon: Clock,
      iconColor: "text-warning",
      ringColor: "ring-warning/20",
      bgIcon: "bg-warning/10",
    },
    {
      label: "Finalizadas",
      value: done,
      icon: CheckCircle2,
      iconColor: "text-success",
      ringColor: "ring-success/20",
      bgIcon: "bg-success/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center gap-3 rounded-xl border border-border/50 bg-card/80 p-4 ring-1 ring-transparent transition-all hover:ring-1 hover:ring-border"
        >
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${stat.bgIcon} ring-1 ${stat.ringColor}`}
          >
            <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
          </div>
          <div>
            <p className="text-2xl font-bold tabular-nums text-card-foreground">
              {stat.value}
            </p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
