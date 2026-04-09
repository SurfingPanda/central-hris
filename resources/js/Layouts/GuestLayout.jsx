import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex">

            {/* ── Left panel (decorative) ── */}
            <div className="hidden lg:flex lg:w-1/2 bg-indigo-600 relative overflow-hidden flex-col justify-between p-12">
                {/* blobs */}
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500 rounded-full opacity-40" />
                <div className="absolute -bottom-32 -right-20 w-80 h-80 bg-indigo-700 rounded-full opacity-40" />

                {/* logo */}
                <Link href={route('home')} className="relative flex items-center gap-2 z-10">
                    <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                    </div>
                    <span className="text-white font-bold text-lg">Central HRIS</span>
                </Link>

                {/* center content */}
                <div className="relative z-10 space-y-8">
                    <div>
                        <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">
                            Your Workforce,<br />Fully in Control
                        </h2>
                        <p className="text-indigo-200 text-base leading-relaxed">
                            Streamline HR operations — from attendance and payroll to performance and compliance — all in one beautiful platform.
                        </p>
                    </div>

                    {/* mini stats */}
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            ['500+', 'Companies'],
                            ['10K+', 'Employees'],
                            ['98%', 'Satisfaction'],
                            ['40%', 'Time Saved'],
                        ].map(([val, label]) => (
                            <div key={label} className="bg-white/10 backdrop-blur rounded-xl p-4">
                                <p className="text-2xl font-extrabold text-white">{val}</p>
                                <p className="text-indigo-200 text-xs mt-0.5">{label}</p>
                            </div>
                        ))}
                    </div>

                    {/* testimonial snippet */}
                    <div className="bg-white/10 backdrop-blur rounded-2xl p-5">
                        <div className="flex gap-1 mb-3">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>
                        <p className="text-white/90 text-sm leading-relaxed italic">
                            "Central HRIS transformed how we manage our 600-person team. Payroll now takes hours, not days."
                        </p>
                        <p className="text-indigo-300 text-xs mt-3 font-medium">— Maria Santos, HR Director</p>
                    </div>
                </div>

                <p className="relative z-10 text-indigo-300 text-xs">
                    &copy; {new Date().getFullYear()} Central HRIS. All rights reserved.
                </p>
            </div>

            {/* ── Right panel (form) ── */}
            <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
                {/* mobile logo */}
                <Link href={route('home')} className="lg:hidden flex items-center gap-2 mb-8">
                    <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                    </div>
                    <span className="font-bold text-lg text-gray-900">Central <span className="text-indigo-600">HRIS</span></span>
                </Link>

                <div className="w-full max-w-md">
                    {children}
                </div>
            </div>

        </div>
    );
}
