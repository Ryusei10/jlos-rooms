// src/app/page.tsx
import Link from 'next/link';
import { getFeaturedProperties } from '../lib/api';
import PropertyCard from '../components/PropertyCard';
import HeroSearch from '../components/HeroSearch';

export default async function HomePage() {
  const featuredRooms = await getFeaturedProperties();

  const categories = [
    { name: "Immediate Move-in", slug: "immediate-move-in", desc: "Start your life from 4 days" },
    { name: "Low Monthly Cost", slug: "low-monthly-cost", desc: "High value, budget friendly" },
    { name: "Private Room", slug: "private-room", desc: "Your own private sanctuary" },
    { name: "Near Shinjuku", slug: "near-shinjuku", desc: "Best access to the city center" }
  ];

  return (
    <div className="bg-white min-h-screen font-sans text-gray-900">
      
      {/* 1. Header */}
      <header className="w-full border-b border-gray-200 py-4 px-6 sticky top-0 bg-white/95 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tighter text-gray-900 hover:opacity-80 transition">
            JLOS<span className="text-blue-600 font-light ml-0.5">Rooms</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-10 text-[11px] font-black uppercase tracking-[0.2em] text-gray-500">
            <Link href="/rooms" className="text-blue-600 border-b-2 border-blue-600 pb-1">Rentals</Link>
            <Link href="/flow" className="hover:text-gray-900 transition">How it works</Link>
            <Link href="/faq" className="hover:text-gray-900 transition">FAQ</Link>
            <Link href="/about" className="hover:text-gray-900 transition">About JLOS</Link>
          </nav>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://images.unsplash.com/photo-1503174971373-b1f69850bbd4?auto=format&fit=crop&w=1600&q=80" 
            alt="Hero Background" className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 w-full flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter drop-shadow-lg text-balance">
            Find Your Home in Japan.
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 font-medium tracking-tight drop-shadow-md">
            English Support. Transparent Pricing. Seamless Process.
          </p>
          <HeroSearch />
          <div className="mt-8">
            <Link href="/rooms" className="text-white text-sm font-bold uppercase tracking-widest border-b border-white hover:border-blue-400 hover:text-blue-400 transition">
              Browse All Available Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Browse by Category */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-12">
          <h2 className="text-xs font-black text-blue-600 uppercase tracking-[0.3em] mb-3">Explore Categories</h2>
          <p className="text-3xl font-black text-gray-900 tracking-tight">Tailored for your lifestyle.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link 
              key={cat.slug} 
              href={`/rooms?tag=${cat.slug}`}
              className="group border border-gray-200 rounded-xl p-8 bg-white hover:border-gray-900 hover:shadow-2xl transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">{cat.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{cat.desc}</p>
              <div className="mt-6 text-xs font-black uppercase tracking-widest text-gray-400 group-hover:text-gray-900 transition-colors">
                Explore →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Featured Properties */}
      <section className="bg-[#f5f6f7] py-24 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-xs font-black text-blue-600 uppercase tracking-[0.3em] mb-3">Featured Listings</h2>
              <h3 className="text-4xl font-black tracking-tight text-gray-900">Highly Recommended.</h3>
            </div>
            <Link href="/rooms" className="bg-gray-900 text-white px-8 py-3 rounded font-bold uppercase tracking-widest text-[10px] hover:bg-blue-700 transition shadow-lg">
              View All Properties
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredRooms.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trust Layer & Flow (修正箇所) */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-b border-gray-100">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-black tracking-tight text-gray-900 mb-6 text-balance">Simple, Fast, Transparent.</h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Foreigner-friendly process from search to move-in. No Japanese? No problem.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { id: "01", title: "Select", desc: "Browse hand-picked rooms with all-inclusive pricing." },
            { id: "02", title: "Reserve", desc: "Confirm availability and secure your room with an easy payment." },
            { id: "03", title: "Move-in", desc: "Get your move-in guide and start your life in Japan in as little as 4 days." }
          ].map((step) => (
            <div key={step.id} className="relative">
              <span className="text-[100px] font-black text-gray-50 absolute -top-16 -left-4 z-0">{step.id}</span>
              <div className="relative z-10 pt-4">
                <h4 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h4>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
          <div className="text-3xl font-black tracking-tighter text-gray-200 mb-10 italic">JLOS<span className="font-light">Rooms</span></div>
          <div className="flex flex-wrap justify-center gap-10 mb-10 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
            <Link href="/rooms" className="hover:text-gray-900">Rentals</Link>
            <Link href="/about" className="hover:text-gray-900">About Us</Link>
            <Link href="/faq" className="hover:text-gray-900">FAQ</Link>
            <Link href="/flow" className="hover:text-gray-900">Flow</Link>
          </div>
          <div className="text-[10px] text-gray-300 font-bold uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} JLOS ROOMS. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}