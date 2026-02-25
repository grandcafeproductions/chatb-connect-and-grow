// ServiceSkeleton.jsx
export function ServiceSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-2 lg:pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-8">
          <div className="lg:col-span-4">
            <div className="space-y-4">
              <div className="aspect-[4/2] rounded-2xl bg-slate-200 animate-pulse" />
              <div className="flex gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-24 h-20 rounded-lg bg-slate-200 animate-pulse" />
                ))}
              </div>
            </div>
            <div className="mt-6">
              <div className="h-8 bg-slate-200 rounded animate-pulse w-3/4 mb-4" />
              <div className="space-y-2">
                <div className="h-4 bg-slate-200 rounded animate-pulse" />
                <div className="h-4 bg-slate-200 rounded animate-pulse w-5/6" />
                <div className="h-4 bg-slate-200 rounded animate-pulse w-2/3" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3">
              <div className="h-6 bg-slate-200 rounded animate-pulse w-1/2" />
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-slate-200 rounded-lg animate-pulse" />
              ))}
            </div>
            <div className="h-48 bg-slate-200 rounded-lg animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}