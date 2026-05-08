// src/app/faq/page.tsx
import Link from 'next/link';

export default function FaqPage() {
  const faqs = [
    {
      q: "Do I need a Japanese guarantor?",
      a: "No. JLOS Rooms specializes in foreigner-friendly housing where a Japanese guarantor is generally not required. We streamline the screening process for you."
    },
    {
      q: "Can I apply while I am still outside of Japan?",
      a: "Yes! Many of our customers reserve their rooms before arriving in Japan. You can complete the process online and move in immediately after your arrival."
    },
    {
      q: "What is included in the 'Monthly Total'?",
      a: "The monthly total includes rent, common area fees, and our system fee. Utilities (electricity, water, gas) and Wi-Fi depend on the specific property, but we always aim for transparency."
    },
    {
      q: "When do I have to pay the initial cost?",
      a: "Initial costs must be paid to secure the room. Please note that the room is not officially reserved until your payment is confirmed."
    },
    {
      q: "Can I stay for a short period (e.g., 3 months)?",
      a: "Yes, we have many properties that accept medium-term stays starting from 1 month. Please check the 'Good for' tags on each property page."
    },
    {
      q: "Is the availability updated in real-time?",
      a: "While we strive for accuracy, room availability in Japan changes very quickly. We recommend clicking 'Check Availability' for the most up-to-date status."
    }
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
            <Link href="/flow" className="hover:text-blue-600">How it works</Link>
            <Link href="/faq" className="text-blue-600">FAQ</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black tracking-tight text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-500">Find answers to common questions about moving in with JLOS Rooms.</p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-start">
                <span className="text-blue-600 mr-3">Q.</span>
                {faq.q}
              </h2>
              <div className="flex items-start text-gray-600 leading-relaxed pl-8 border-l-2 border-gray-100 mt-4">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>

        {/* サポートへの誘導 */}
        <div className="mt-20 text-center bg-white border border-gray-200 rounded-2xl p-10">
          <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
          <p className="text-gray-500 mb-8">Our English-speaking team is here to help you find your new home.</p>
          <Link href="/rooms" className="inline-block bg-blue-700 text-white px-8 py-3 rounded font-bold hover:bg-blue-800 transition">
            Contact Support
          </Link>
        </div>
      </main>

      <footer className="py-12 text-center text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">
        © 2026 JLOS Rooms. All rights reserved.
      </footer>
    </div>
  );
}