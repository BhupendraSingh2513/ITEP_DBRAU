export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-pulse space-y-8">
      <div className="h-44 rounded-2xl bg-navy/10" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-48 rounded-xl bg-navy/10" />
        <div className="h-48 rounded-xl bg-navy/10" />
        <div className="h-48 rounded-xl bg-navy/10" />
      </div>
      <div className="h-64 rounded-xl bg-navy/5" />
    </div>
  );
}
