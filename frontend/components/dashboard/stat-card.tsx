import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-ink-50 dark:bg-white/10">
          <Icon className="h-5 w-5 text-ink-700 dark:text-ink-400" strokeWidth={1.75} />
        </div>
        <div>
          <p className="font-mono text-xl font-medium leading-none">{value}</p>
          <p className="mt-1 text-xs text-ink-900/50 dark:text-white/40">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}
