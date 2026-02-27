import { MapPin, ArrowRight, ShieldCheck, Search, Wifi, Smartphone, CheckCircle, ChevronRight, Twitter, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
    return (
        <div className="flex min-h-screen flex-col font-sans text-slate-900 selection:bg-blue-100">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 flex h-20 items-center justify-between border-b border-slate-200/50 bg-white/80 px-8 backdrop-blur-md">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <MapPin size={22} className="fill-blue-600/20" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900">IndoorPin</span>
                </div>

                <div className="hidden items-center gap-8 md:flex">
                    <Link href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">How it Works</Link>
                    <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Features</Link>
                    <Link href="#pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Pricing</Link>
                    <Link href="#contact" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Contact</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="hidden text-sm font-semibold text-slate-700 hover:text-slate-900 md:block transition-colors">
                        Sign In
                    </Link>
                    <Link href="/dashboard" className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition-all active:scale-95">
                        Get Started
                    </Link>
                </div>
            </nav>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative overflow-hidden bg-[#f8fafc] px-6 pt-24 pb-32 lg:px-12">
                    {/* Subtle gradient blob background */}
                    <div className="absolute left-1/2 top-0 -z-10 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/40 blur-[100px]" />

                    <div className="mx-auto max-w-7xl">
                        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
                            <div className="flex flex-col items-start gap-8">
                                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-50/50 px-3 py-1 font-medium text-blue-600 shadow-sm backdrop-blur-sm">
                                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white">
                                        <CheckCircle size={12} strokeWidth={3} />
                                    </div>
                                    <span className="text-xs font-bold tracking-wide">v2.0 Now Available in 50+ Malls</span>
                                </div>

                                <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl md:text-[4.5rem] leading-[1.05]">
                                    Navigate Indoors <br />
                                    with <span className="text-blue-600">Precision</span>
                                </h1>

                                <p className="max-w-xl text-lg text-slate-600 leading-relaxed md:text-xl">
                                    IndoorPin provides pinpoint accuracy for delivery riders and shoppers in large complexes. Never get lost inside a mall again with our advanced AR guidance.
                                </p>

                                <div className="flex flex-col gap-4 sm:flex-row w-full sm:w-auto mt-2">
                                    <Link href="/dashboard" className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:shadow-blue-500/30 transition-all active:scale-95">
                                        Start Navigating
                                    </Link>
                                    <button className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-4 text-base font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition-all active:scale-95">
                                        View Demo
                                    </button>
                                </div>

                                <div className="mt-6 flex items-center gap-4">
                                    <div className="flex -space-x-3">
                                        <img className="h-10 w-10 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?u=a" alt="User 1" />
                                        <img className="h-10 w-10 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?u=b" alt="User 2" />
                                        <img className="h-10 w-10 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?u=c" alt="User 3" />
                                    </div>
                                    <p className="text-sm font-medium text-slate-500">
                                        Trusted by <strong className="text-slate-800">10,000+</strong> riders
                                    </p>
                                </div>
                            </div>

                            {/* Hero Graphic */}
                            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
                                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-100 to-white opacity-50 blur-xl"></div>
                                <div className="relative overflow-hidden rounded-3xl border border-slate-200/50 bg-white shadow-2xl shadow-slate-200/50 ring-1 ring-slate-900/5">
                                    <div className="relative aspect-[4/3] w-full bg-slate-100">
                                        {/* Map Background MapImage */}
                                        <img
                                            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                            alt="Map view"
                                            className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-multiply"
                                        />

                                        {/* Map Pins overlay effect */}
                                        <div className="absolute inset-0 bg-blue-500/5 backdrop-blur-[1px]"></div>

                                        {/* "You are here" tooltip */}
                                        <div className="absolute top-[35%] left-[60%] flex flex-col items-center animate-bounce duration-2000">
                                            <div className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg relative after:absolute after:-bottom-1 after:left-1/2 after:h-2 after:w-2 after:-translate-x-1/2 after:rotate-45 after:bg-blue-600">
                                                You are here
                                            </div>
                                            <div className="mt-3 relative flex h-5 w-5 items-center justify-center">
                                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                                                <span className="relative inline-flex h-3 w-3 rounded-full bg-white ring-4 ring-blue-600"></span>
                                            </div>
                                        </div>

                                        {/* Routing Panel graphic */}
                                        <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-4 shadow-xl ring-1 ring-slate-200 backdrop-blur-md">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                                        <ArrowRight size={20} className="rotate-[-45deg]" strokeWidth={2.5} />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-500">Next turn in 15m</p>
                                                        <p className="text-base font-bold text-slate-900">Zara, Level 2</p>
                                                    </div>
                                                </div>
                                                <div className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-600">
                                                    On Time
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="bg-white py-24 sm:py-32">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center">
                            <h2 className="text-sm font-bold tracking-wide text-blue-600 uppercase">Why Choose IndoorPin?</h2>
                            <p className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                                Solving the last-mile problem for indoors
                            </p>
                            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                                Our technology bridges the gap between outdoor GPS and indoor complexity, saving you time and frustration.
                            </p>
                        </div>

                        <div className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-8 sm:mt-24 lg:max-w-none lg:grid-cols-3">
                            {/* Feature 1 */}
                            <div className="flex flex-col gap-6 rounded-3xl bg-[#f8fafc] p-10 ring-1 ring-slate-200/50 hover:bg-slate-50 transition-colors">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">Precision Indoor GPS</h3>
                                    <p className="mt-4 text-slate-600 leading-relaxed text-sm">
                                        Navigate multi-story buildings with 1-meter accuracy using our advanced positioning system that combines sensor fusion and magnetic fingerprinting.
                                    </p>
                                </div>
                            </div>

                            {/* Feature 2 */}
                            <div className="flex flex-col gap-6 rounded-3xl bg-[#f8fafc] p-10 ring-1 ring-slate-200/50 hover:bg-slate-50 transition-colors">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                                    <Search size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">Pinpoint Unit Search</h3>
                                    <p className="mt-4 text-slate-600 leading-relaxed text-sm">
                                        Find specific store units or apartment numbers instantly. Our database is updated daily to ensure you never knock on the wrong door.
                                    </p>
                                </div>
                            </div>

                            {/* Feature 3 */}
                            <div className="flex flex-col gap-6 rounded-3xl bg-[#f8fafc] p-10 ring-1 ring-slate-200/50 hover:bg-slate-50 transition-colors">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                                    <Wifi size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">Auto Wi-Fi Check-In</h3>
                                    <p className="mt-4 text-slate-600 leading-relaxed text-sm">
                                        Automatically connect to localized Wi-Fi networks to enhance positioning reliability even in dead zones or basements.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works Section */}
                <section id="how-it-works" className="bg-[#f8fafc] py-24 sm:py-32">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">

                            {/* Left text / steps */}
                            <div className="flex flex-col gap-10">
                                <div>
                                    <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                                        How It Works
                                    </h2>
                                    <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-lg">
                                        Seamless integration for riders and visitors. No complex setup required, just open and go.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-8 mt-4">
                                    <div className="flex gap-5">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white shadow-md">
                                            1
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">Scan to Start</h3>
                                            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                                Scan the QR code at the entrance or open the app to instantly calibrate your location within the building.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-5">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white shadow-md">
                                            2
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">Follow the Path</h3>
                                            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                                Follow the intuitive AR overlay arrows or 2D map guidance directly to your destination unit.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-5">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white shadow-md">
                                            3
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">Arrive at Doorstep</h3>
                                            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                                Confirm arrival at the exact unit number. Perfect for food delivery and courier services.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-2">
                                    <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors">
                                        Learn more about our technology
                                        <ArrowRight size={16} />
                                    </a>
                                </div>
                            </div>

                            {/* Right Image */}
                            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-slate-900 shadow-2xl ring-1 ring-slate-900/10">
                                    <img
                                        src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                        alt="Person using phone for navigation"
                                        className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-luminosity"
                                    />
                                    {/* Overlay grad */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>

                                    {/* Floating Mock UI */}
                                    <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-white/10 p-5 backdrop-blur-md ring-1 ring-white/20">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                                                <CheckCircle size={16} strokeWidth={3} />
                                            </div>
                                            <h4 className="font-bold text-white text-base">Destination Reached</h4>
                                        </div>
                                        <p className="mt-3 text-sm font-medium text-slate-200">Unit 405, Tech Plaza</p>
                                        <p className="mt-1 text-xs text-slate-400">Arrival time: 10:42 AM</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-[#0f172a] py-24 sm:py-32">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                                Ready to find your way?
                            </h2>
                            <p className="mx-auto mt-6 max-w-xl text-lg text-slate-300 leading-relaxed">
                                Join thousands of delivery partners and shoppers saving time with IndoorPin. Download the app today.
                            </p>
                            <div className="mt-10 flex items-center justify-center gap-6">
                                <Link href="/dashboard" className="rounded-full bg-blue-600 px-8 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all">
                                    Get Started Now
                                </Link>
                                <a href="#" className="text-sm font-semibold leading-6 text-white hover:text-slate-300 transition-colors flex items-center gap-1.5">
                                    Contact Sales <span aria-hidden="true">&rarr;</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-[#f8fafc] border-t border-slate-200 py-12">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-8">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                            <MapPin size={18} className="fill-blue-600/20" />
                        </div>
                        <span className="text-lg font-bold text-slate-900">IndoorPin</span>
                    </div>

                    <p className="text-sm text-slate-500 text-center sm:text-left">
                        &copy; 2024 IndoorPin Inc. All rights reserved.
                    </p>

                    <div className="flex items-center gap-5 text-slate-400">
                        <a href="#" className="hover:text-slate-600 transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="hover:text-slate-600 transition-colors"><Github size={20} /></a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
