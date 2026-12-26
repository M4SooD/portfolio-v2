export interface StatItem {
  value: string;
  label: string;
}

interface StatCardProps {
  item: StatItem;
}

export const StatCard = ({ item }: StatCardProps) => {
  return (
    <div className="surface group relative overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <p className="font-mono text-3xl font-semibold tracking-[-0.04em] tabular-nums text-primary sm:text-4xl">
        {item.value}
      </p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.label}</p>
    </div>
  );
};
