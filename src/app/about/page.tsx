// src/app/about/page.tsx
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen text-gray-900 font-sans">
      <header className="w-full border-b border-gray-200 py-4 px-6 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-extrabold tracking-tighter text-gray-900">
            JLOS<span className="text-blue-600 font-light ml-0.5">Rooms</span>
          </Link>
        </div>
      </header>

      <main>
        {/* ビジョンセクション */}
        <section className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-black tracking-tighter mb-8">Empowering your life in Japan.</h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-12">
            JLOS Rooms is a housing platform specifically designed for international residents, students, and professionals moving to Japan. We bridge the gap between complex Japanese real estate customs and your need for a simple, fast, and transparent move-in experience.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="border-t-4 border-blue-600 pt-6">
              <h3 className="font-bold text-lg mb-2">English Support</h3>
              <p className="text-sm text-gray-500">No Japanese language skills required. Our team supports you in English throughout the process.</p>
            </div>
            <div className="border-t-4 border-blue-600 pt-6">
              <h3 className="font-bold text-lg mb-2">No Hidden Costs</h3>
              <p className="text-sm text-gray-500">We provide clear, all-inclusive monthly pricing so you know exactly what you pay.</p>
            </div>
            <div className="border-t-4 border-blue-600 pt-6">
              <h3 className="font-bold text-lg mb-2">Fast Move-in</h3>
              <p className="text-sm text-gray-500">Our streamlined GG-style operation allows for move-in as early as 4 days after reservation.</p>
            </div>
          </div>
        </section>

        {/* CTA セクション */}
        <section className="bg-[#f5f6f7] py-20 text-center">
          <h2 className="text-3xl font-black mb-6">Find your home with confidence.</h2>
          <Link href="/rooms" className="text-blue-600 font-bold text-xl hover:underline">
            View available apartments →
          </Link>
        </section>
      </main>
    </div>
  );
}