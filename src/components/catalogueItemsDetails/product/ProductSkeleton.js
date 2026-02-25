// ProductSkeleton.jsx
export function ProductSkeleton() {
  return (
    <div className="flex items-start justify-center min-h-screen p-2 sm:p-4">
      <div className="bg-white relative w-full max-w-7xl my-2 sm:my-4 overflow-hidden text-left align-middle transition-all transform">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8 p-3 sm:p-6">
          <div className="space-y-2 sm:space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg animate-pulse" />
            <div className="flex space-x-1 sm:space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-lg animate-pulse"
                />
              ))}
            </div>
          </div>
          <div className="space-y-3 sm:space-y-6 animate-pulse">
            <div className="space-y-2">
              <div className="h-4 bg-gray-100 rounded w-1/3" />
              <div className="h-8 bg-gray-100 rounded w-3/4" />
              <div className="h-4 bg-gray-100 rounded w-1/2" />
            </div>
            <div className="border-t border-b border-gray-200 py-4">
              <div className="h-8 bg-gray-100 rounded w-1/4" />
            </div>
            <div className="h-20 bg-gray-100 rounded" />
            <div className="h-32 bg-gray-100 rounded" />
            <div className="space-y-2">
              <div className="h-12 bg-gray-100 rounded" />
              <div className="h-12 bg-gray-100 rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}