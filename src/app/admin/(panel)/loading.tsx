export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="h-32 rounded-2xl bg-navy/10" />
        ))}
      </div>
      <div className="h-72 rounded-2xl bg-navy/10" />
    </div>
  );
}
