"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCategories, type Filters } from "@/hooks/use-tasks";
import { Search } from "lucide-react";

type TaskFiltersProps = {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
};

export function TaskFilters({ filters, onFilterChange }: TaskFiltersProps) {
  const categories = useCategories();

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar por nome..."
          value={filters.search}
          onChange={(e) =>
            onFilterChange({ ...filters, search: e.target.value })
          }
          className="border-border/50 bg-card/60 pl-9 placeholder:text-muted-foreground/60 focus-visible:border-primary/40 focus-visible:ring-primary/20"
        />
      </div>

      <div className="flex gap-2">
        <Select
          value={filters.status || "all"}
          onValueChange={(v) =>
            onFilterChange({ ...filters, status: v })
          }
        >
          <SelectTrigger className="w-[140px] border-border/50 bg-card/60">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="todo">Pendentes</SelectItem>
            <SelectItem value="in_progress">Em andamento</SelectItem>
            <SelectItem value="done">Finalizadas</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.priority || "all"}
          onValueChange={(v) =>
            onFilterChange({ ...filters, priority: v })
          }
        >
          <SelectTrigger className="w-[130px] border-border/50 bg-card/60">
            <SelectValue placeholder="Prioridade" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="high">Urgente</SelectItem>
            <SelectItem value="medium">Normal</SelectItem>
            <SelectItem value="low">Baixa</SelectItem>
          </SelectContent>
        </Select>

        {categories.length > 0 && (
          <Select
            value={filters.category || "all"}
            onValueChange={(v) =>
              onFilterChange({ ...filters, category: v })
            }
          >
            <SelectTrigger className="w-[140px] border-border/50 bg-card/60">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>
    </div>
  );
}
