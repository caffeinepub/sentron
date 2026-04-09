import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Device } from "@/types";
import { Filter } from "lucide-react";

export type AlertFilter = "all" | "active" | "resolved";

interface AlertFiltersProps {
  devices: Device[];
  activeFilter: AlertFilter;
  selectedDeviceId: string | null;
  onFilterChange: (f: AlertFilter) => void;
  onDeviceChange: (id: string | null) => void;
  totalCount: number;
  activeCount: number;
  resolvedCount: number;
}

const STATUS_FILTERS: { label: string; value: AlertFilter }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Resolved", value: "resolved" },
];

export function AlertFilters({
  devices,
  activeFilter,
  selectedDeviceId,
  onFilterChange,
  onDeviceChange,
  totalCount,
  activeCount,
  resolvedCount,
}: AlertFiltersProps) {
  const counts: Record<AlertFilter, number> = {
    all: totalCount,
    active: activeCount,
    resolved: resolvedCount,
  };

  return (
    <div className="space-y-3" data-ocid="alert-filters">
      {/* Status filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => onFilterChange(f.value)}
            data-ocid={`filter-${f.value}`}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border ${
              activeFilter === f.value
                ? "bg-primary/20 text-primary border-primary/40"
                : "bg-muted/40 text-muted-foreground border-border hover:bg-muted/70 hover:text-foreground"
            }`}
          >
            {f.label}
            <Badge
              variant="outline"
              className={`text-xs px-1.5 py-0 leading-none ${
                activeFilter === f.value
                  ? "border-primary/40 text-primary"
                  : "border-border text-muted-foreground"
              }`}
            >
              {counts[f.value]}
            </Badge>
          </button>
        ))}
      </div>

      {/* Device filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-muted-foreground font-medium flex-shrink-0">
          Device:
        </span>
        <Button
          size="sm"
          variant="ghost"
          className={`h-7 px-3 text-xs rounded-full transition-smooth ${
            selectedDeviceId === null
              ? "bg-secondary text-secondary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
          onClick={() => onDeviceChange(null)}
          data-ocid="filter-device-all"
        >
          All Devices
        </Button>
        {devices.map((d) => (
          <Button
            key={d.id}
            size="sm"
            variant="ghost"
            className={`h-7 px-3 text-xs rounded-full transition-smooth ${
              selectedDeviceId === d.id
                ? "bg-secondary text-secondary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => onDeviceChange(d.id)}
            data-ocid={`filter-device-${d.id}`}
          >
            {d.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
