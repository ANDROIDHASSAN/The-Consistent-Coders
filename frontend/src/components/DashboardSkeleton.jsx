export default function DashboardSkeleton() {
  return (
    <div className="space-y-4 p-6 animate-pulse">
      <div className="h-8 w-48 rounded bg-white/10" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-28 rounded-xl bg-white/10" />
        ))}
      </div>
      <div className="h-64 rounded-xl bg-white/10" />
    </div>
  );
}
