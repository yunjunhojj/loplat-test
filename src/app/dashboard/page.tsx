"use client";

import {
  MapPin,
  Search,
  Mic,
  Bell,
  Map,
  BookOpen,
  Route,
  Heart,
  Shirt,
  Utensils,
  Smartphone,
  Wrench,
  HelpCircle,
  Navigation,
  Layers,
  Plus,
  Minus,
  Navigation2,
  Share2
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex h-screen w-full flex-col bg-white text-slate-800 font-sans">
      {/* Top Navigation */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <MapPin size={20} className="fill-blue-600/20" />
          </div>
          <span className="text-xl font-bold tracking-tight">IndoorPin</span>
        </div>

        <div className="flex w-full max-w-2xl items-center px-8">
          <div className="relative flex w-full items-center">
            <Search className="absolute left-3 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search for stores, facilities, or unit numbers..."
              className="h-10 w-full rounded-md border border-slate-200 bg-slate-50 pl-10 pr-10 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400"
            />
            <Mic className="absolute right-3 text-slate-400" size={18} />
          </div>
        </div>

        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-slate-900 transition-colors">Dashboard</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Analytics</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Settings</a>
          
          <div className="h-6 w-px bg-slate-200 ml-2 mr-2"></div>
          
          <button className="relative text-slate-500 hover:text-slate-900 transition-colors">
            <Bell size={20} />
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full border-2 border-white bg-red-500"></span>
          </button>
          
          <button className="h-8 w-8 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
            <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User" className="h-full w-full object-cover" />
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="flex w-64 flex-col border-r border-slate-200 overflow-y-auto w-[280px] shrink-0">
          <div className="p-6 pb-2">
            <h2 className="text-lg font-bold text-slate-900">Mall Central</h2>
            <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-blue-600">
              <MapPin size={14} fill="currentColor" />
              <span>Downtown Complex</span>
            </div>
          </div>

          <nav className="mt-4 flex flex-col gap-1 px-4">
            <a href="#" className="flex items-center gap-3 rounded-md bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-700">
              <div className="flex h-5 w-5 items-center justify-center rounded bg-blue-600 text-white">
                <Map size={12} />
              </div>
              Map View
            </a>
            <a href="#" className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
              <BookOpen size={18} className="text-slate-400" />
              Unit Directory
            </a>
            <a href="#" className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
              <Route size={18} className="text-slate-400" />
              Routes
            </a>
            <a href="#" className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
              <Heart size={18} className="text-slate-400" />
              Favorites
            </a>
          </nav>

          <div className="mt-8 px-6">
            <h3 className="text-xs font-bold tracking-wider text-slate-400">CATEGORIES</h3>
            
            <ul className="mt-4 flex flex-col gap-3">
              <li className="flex items-center justify-between group">
                <a href="#" className="flex items-center gap-3 text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-50 text-pink-500">
                    <Shirt size={16} />
                  </div>
                  Fashion
                </a>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500 group-hover:bg-slate-200 transition-colors">42</span>
              </li>
              <li className="flex items-center justify-between group">
                <a href="#" className="flex items-center gap-3 text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                    <Utensils size={16} />
                  </div>
                  Food & Dining
                </a>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500 group-hover:bg-slate-200 transition-colors">18</span>
              </li>
              <li className="flex items-center justify-between group">
                <a href="#" className="flex items-center gap-3 text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                    <Smartphone size={16} />
                  </div>
                  Electronics
                </a>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500 group-hover:bg-slate-200 transition-colors">12</span>
              </li>
              <li className="flex items-center justify-between group">
                <a href="#" className="flex items-center gap-3 text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-500">
                    <Wrench size={16} />
                  </div>
                  Services
                </a>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500 group-hover:bg-slate-200 transition-colors">8</span>
              </li>
            </ul>
          </div>

          <div className="mt-auto p-4 mb-2">
            <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
              <HelpCircle size={18} fill="currentColor" className="text-slate-700" color="white" />
              Help & Support
            </button>
          </div>
        </aside>

        {/* Map View Area */}
        <main className="flex-1 p-3 bg-white">
          <div className="relative h-full w-full rounded-lg border-4 border-[#aeaaaa]/30 bg-[#ebebeb] overflow-hidden">
            
            {/* Center Map Placeholder Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-6xl font-light text-slate-400 opacity-60 tracking-widest font-mono">300×300</span>
            </div>

            {/* Top Search Ovrelay */}
            <div className="absolute left-1/2 top-6 flex w-full max-w-xl -translate-x-1/2 items-center rounded-xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
              <Navigation className="ml-3 text-blue-600 shrink-0 rotate-45" size={20} fill="currentColor" />
              <input
                type="text"
                placeholder="Where do you want to go inside Mall Central?"
                className="mx-3 w-full bg-transparent text-sm font-medium text-slate-700 outline-none placeholder:text-slate-400"
              />
              <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-md shadow-blue-500/30 hover:bg-blue-700 transition-colors">
                <Navigation2 className="rotate-90 ml-0.5" size={18} fill="currentColor" strokeWidth={1.5} />
              </button>
            </div>

            {/* Map Pins */}
            {/* Zara Pin */}
            <div className="absolute left-[47%] top-[45%] flex flex-col items-center">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#a855f7] text-white shadow-lg after:absolute after:-bottom-1 after:left-1/2 after:h-2.5 after:w-2.5 after:-translate-x-1/2 after:rotate-45 after:bg-[#a855f7]">
                <span className="h-3 w-3 rounded-full bg-white z-10"></span>
              </div>
              <span className="mt-3 rounded border border-slate-100 bg-white px-2 py-1 text-xs font-bold text-slate-700 shadow-sm relative z-10">Zara</span>
            </div>

            {/* Burger King Pin */}
            <div className="absolute left-[70%] top-[60%] flex flex-col items-center">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#f97316] text-white shadow-lg after:absolute after:-bottom-1 after:left-1/2 after:h-2.5 after:w-2.5 after:-translate-x-1/2 after:rotate-45 after:bg-[#f97316]">
                <span className="h-3 w-3 rounded-full bg-white z-10"></span>
              </div>
              <span className="mt-3 rounded border border-slate-100 bg-white px-2 py-1 text-xs font-bold text-slate-700 shadow-sm relative z-10">Burger King</span>
            </div>

            {/* Current Location Pin */}
            <div className="absolute left-[62%] top-[65%] flex flex-col items-center z-20">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/20">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 text-white shadow-lg after:absolute after:-bottom-1.5 after:left-1/2 after:h-3 after:w-3 after:-translate-x-1/2 after:rotate-45 after:bg-blue-500">
                  <MapPin size={18} className="z-10 bg-white text-blue-500 rounded-full w-4 h-4 p-[1px]" fill="white" />
                </div>
              </div>
            </div>

            {/* Tech Haven Card overlay (bottom left) */}
            <div className="absolute bottom-6 left-6 w-80 overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-slate-200">
              <div className="relative h-36 w-full bg-slate-200">
                <img src="https://images.unsplash.com/photo-1550005973-ed406cb00798?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Tech Haven store" className="h-full w-full object-cover" />
                <div className="absolute right-3 top-3 rounded bg-white px-2 py-1 text-[11px] font-bold text-slate-800 shadow-sm">Unit 204</div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">Tech Haven</h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">Electronics & Gadgets</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold tracking-wide text-emerald-600">Open Now</span>
                </div>
                
                <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Layers size={14} className="text-slate-700" />
                    Floor 2
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-700 text-sm leading-none font-bold">◷</span>
                    Until 9 PM
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-colors">
                    <Navigation2 size={16} className="rotate-90 ml-[-4px]" fill="currentColor" />
                    Navigate
                  </button>
                  <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side UI Controls */}
            {/* Floor Selector */}
            <div className="absolute right-6 top-1/2 flex -translate-y-1/2 flex-col items-center rounded-2xl bg-white px-2.5 py-3 shadow-sm ring-1 w-12 ring-slate-200">
              <button className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-900">R</button>
              <button className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-900">3</button>
              <button className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white shadow-md shadow-blue-500/30">2</button>
              <button className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-900">1</button>
              <button className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-900">G</button>
              <div className="my-2 h-px w-6 bg-slate-200"></div>
              <button className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900">
                <Layers size={16} fill="currentColor" />
              </button>
            </div>

            {/* Zoom & Compass Controls */}
            <div className="absolute bottom-6 right-6 flex flex-col items-center gap-3">
              <div className="flex flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 overflow-hidden w-11">
                <button className="flex h-11 w-11 items-center justify-center text-slate-600 hover:bg-slate-50 border-b border-slate-100 transition-colors">
                  <Plus size={20} />
                </button>
                <button className="flex h-11 w-11 items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors">
                  <Minus size={20} />
                </button>
              </div>
              <button className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 transition-colors">
                <Navigation2 size={20} fill="currentColor" />
              </button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
