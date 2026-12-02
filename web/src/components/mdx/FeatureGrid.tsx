import { ReactNode } from "react";
<<<<<<< HEAD
=======
import { cn } from "@/lib/utils";
>>>>>>> upstream/main

interface FeatureProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function Feature({ title, description, children }: FeatureProps) {
  return (
<<<<<<< HEAD
    <div className="p-3 bg-white dark:bg-zinc-900 rounded border border-zinc-100 dark:border-zinc-800 text-center">
      <div className="font-bold text-xs mb-1">{title}</div>
      {description && (
        <div className="text-[10px] text-zinc-500">{description}</div>
=======
    <div className="rounded-lg border border-border bg-card p-4 text-center transition-colors hover:border-brand/40">
      <div className="font-mono text-sm font-semibold text-foreground">
        {title}
      </div>
      {description && (
        <div className="mt-1 text-xs text-muted-foreground">
          {description}
        </div>
>>>>>>> upstream/main
      )}
      {children}
    </div>
  );
}

interface FeatureGridProps {
  cols?: 2 | 3 | 4;
  children: ReactNode;
}

export function FeatureGrid({ cols = 4, children }: FeatureGridProps) {
  const colsClass = {
    2: "grid-cols-2",
<<<<<<< HEAD
    3: "grid-cols-3",
=======
    3: "grid-cols-2 md:grid-cols-3",
>>>>>>> upstream/main
    4: "grid-cols-2 md:grid-cols-4",
  };

  return (
<<<<<<< HEAD
    <div className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 mb-6">
      <div className={`grid ${colsClass[cols]} gap-4`}>{children}</div>
=======
    <div className="rounded-lg border border-border bg-muted/50 p-4 mb-6">
      <div className={cn("grid gap-3", colsClass[cols])}>{children}</div>
>>>>>>> upstream/main
    </div>
  );
}
