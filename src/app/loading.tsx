// src/app/loading.tsx
export default function Loading() {
  return (
    <div className="bg-white min-h-screen">
      <div className="w-full h-16 border-b border-gray-100 mb-8 animate-pulse bg-gray-50" />
      <main className="max-w-7xl mx-auto px-6">
        <div className="w-64 h-12 bg-gray-100 rounded mb-12 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
              <div className="w-full h-48 bg-gray-100 animate-pulse" />
              <div className="p-6 space-y-4">
                <div className="w-1/2 h-6 bg-gray-100 animate-pulse" />
                <div className="w-full h-4 bg-gray-100 animate-pulse" />
                <div className="w-3/4 h-4 bg-gray-100 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}