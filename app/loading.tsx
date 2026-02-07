export default function Loading() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Skeleton Hero */}
      <div className="w-full h-64 bg-gray-100 rounded-xl animate-pulse mb-12" />

      {/* Skeleton Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="h-8 w-48 bg-gray-100 rounded-lg animate-pulse" />
        <div className="flex gap-2">
          <div className="h-10 w-24 bg-gray-100 rounded-full animate-pulse" />
          <div className="h-10 w-28 bg-gray-100 rounded-full animate-pulse" />
          <div className="h-10 w-32 bg-gray-100 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Skeleton Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-4">
            <div className="aspect-[16/10] bg-gray-100 rounded-xl animate-pulse" />
            <div className="h-4 w-24 bg-gray-100 rounded animate-pulse" />
            <div className="h-6 w-3/4 bg-gray-100 rounded animate-pulse" />
            <div className="h-4 w-full bg-gray-100 rounded animate-pulse" />
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-100 rounded-full animate-pulse" />
              <div className="h-4 w-20 bg-gray-100 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}