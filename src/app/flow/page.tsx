// src/app/flow/page.tsx
import Link from 'next/link';

export default function FlowPage() {
  const steps = [
    { title: "Search for a Room", desc: "Find your ideal room in Tokyo based on your budget and preferred area. All prices are all-inclusive." },
    { title: "Check Availability", desc: "Click the 'Check Availability' button. Our team will verify the latest status with the property manager immediately." },
    { title: "Receive Move-in Guide", desc: "We will send you a detailed move-in guide and the total initial cost via email or your preferred contact method." },
    { title: "Payment & Reservation", desc: "Pay the initial costs (usually via bank transfer or card). Once payment is confirmed, the room is officially reserved for you." },
    { title: "Contract & Key Guidance", desc: "Complete the contract procedures. We will provide detailed instructions on how to receive your keys." },
    { title: "Move-in", desc: "Welcome to your new home in Japan! Our support continues even after you move in." }
  ];

  return (
    <div className="bg-[#f5f6f7] min-h-screen text-gray-900 font-sans">
      {/* 共通ヘッダー */}
      <header className="w-full bg-white border-b border-gray-200 py-4 px-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-extrabold tracking-tighter text-gray-900">
            JLOS<span className="text-blue-600 font-light ml-0.5">Rooms</span>
          </Link>
          <nav className="flex space-x-6 text-xs font-bold uppercase tracking-widest text-gray-500">
            <Link href="/rooms" className="hover:text-blue-600">Rentals</Link>
            <Link href="/flow" className="text-blue-600">How it works</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black tracking-tight text-gray-900 mb-4">How it Works</h1>
          <p className="text-lg text-gray-500">A simple, transparent process designed for international residents.</p>
        </div>

        {/* タイムライン形式のプロセス表示 */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-8 bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
              <div className="shrink-0">
                <span className="text-5xl font-black text-blue-50 opacity-100 flex items-center justify-center w-16 h-16 bg-blue-600 !text-white rounded-lg">
                  {index + 1}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h2>
                <p className="text-gray-600 leading-relaxed text-lg">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Note */}
        <div className="mt-20 p-10 bg-gray-900 rounded-2xl text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Ready to start your life in Japan?</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">Our English-speaking staff will support your housing search and move-in process every step of the way.</p>
          <Link href="/rooms" className="inline-block bg-white text-gray-900 px-10 py-4 rounded-lg font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-colors">
            Browse Available Rooms
          </Link>
        </div>
      </main>

      <footer className="py-12 text-center text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">
        © 2026 JLOS Rooms. All rights reserved.
      </footer>
    </div>
  );
}