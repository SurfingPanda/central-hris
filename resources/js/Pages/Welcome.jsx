import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    const features = [
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            title: 'Employee Management',
            desc: 'Centralize employee records, documents, and history in one secure place. Onboard new hires faster with automated workflows.',
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            ),
            title: 'Attendance & Leave',
            desc: 'Track attendance in real-time, manage leave requests, and get instant approvals — all from a single dashboard.',
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: 'Payroll Processing',
            desc: 'Automate salary computations, deductions, and tax filings. Generate payslips in seconds with zero manual errors.',
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            ),
            title: 'Performance Reviews',
            desc: 'Set goals, run 360° evaluations, and track KPIs with built-in analytics to help your team grow continuously.',
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            ),
            title: 'Training & Development',
            desc: "Schedule training programs, track completions, and build learning paths tailored to each employee's role.",
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
            title: 'Reports & Analytics',
            desc: 'Make data-driven HR decisions with real-time dashboards, workforce analytics, and exportable compliance reports.',
        },
    ];

    const steps = [
        { step: '01', title: 'Set Up Your Organization', desc: 'Configure departments, positions, and company policies in minutes.' },
        { step: '02', title: 'Import Your Team', desc: 'Bulk-import employees or add them individually with our guided onboarding.' },
        { step: '03', title: 'Automate HR Workflows', desc: 'Let the system handle approvals, payroll runs, and notifications automatically.' },
        { step: '04', title: 'Gain Insights', desc: 'Monitor workforce health and make informed decisions from your dashboard.' },
    ];

    const stats = [
        { value: '10,000+', label: 'Employees Managed' },
        { value: '500+', label: 'Companies Trust Us' },
        { value: '98%', label: 'Customer Satisfaction' },
        { value: '40%', label: 'Time Saved on HR Tasks' },
    ];

    const testimonials = [
        {
            name: 'Maria Santos',
            role: 'HR Director, TechCorp PH',
            avatar: 'MS',
            quote: 'Central HRIS cut our payroll processing time from 3 days to 4 hours. The automation is a game-changer for our 600-person team.',
        },
        {
            name: 'James Reyes',
            role: 'CEO, BuildRight Inc.',
            avatar: 'JR',
            quote: 'We finally have one system for everything — from hiring to performance reviews. Our HR team is now truly strategic.',
        },
        {
            name: 'Ana Lim',
            role: 'Operations Manager, RetailHub',
            avatar: 'AL',
            quote: 'The leave and attendance tracking alone saved us countless hours per month. Highly recommend to any growing company.',
        },
    ];

    return (
        <>
            <Head title="Central HRIS — Modern HR Management" />

            <div className="min-h-screen bg-white text-gray-900 antialiased">

                {/* ── Navigation ── */}
                <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <span className="text-lg font-bold text-gray-900">Central <span className="text-indigo-600">HRIS</span></span>
                        </div>

                        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
                            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">How It Works</a>
                            <a href="#testimonials" className="hover:text-indigo-600 transition-colors">Testimonials</a>
                        </div>

                        <div className="flex items-center gap-3">
                            {auth?.user ? (
                                <Link href={route('dashboard')} className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link href={route('login')} className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                                        Sign In
                                    </Link>
                                    <Link href={route('register')} className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                {/* ── Hero ── */}
                <section className="pt-32 pb-24 px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-blue-50 relative overflow-hidden">
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-20 -left-32 w-96 h-96 bg-indigo-100 rounded-full opacity-50 blur-3xl" />
                        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-100 rounded-full opacity-40 blur-3xl" />
                    </div>
                    <div className="relative max-w-7xl mx-auto text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-6">
                            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                            The All-in-One HR Platform
                        </span>
                        <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
                            Manage Your People,<br />
                            <span className="text-indigo-600">Not Your Paperwork</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg text-gray-500 leading-relaxed mb-10">
                            Central HRIS streamlines everything from hiring to payroll so your HR team can focus on what matters most — your people.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            {auth?.user ? (
                                <Link href={route('dashboard')} className="px-8 py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                                    Go to Dashboard →
                                </Link>
                            ) : (
                                <>
                                    <Link href={route('register')} className="px-8 py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                                        Start for Free →
                                    </Link>
                                    <a href="#features" className="px-8 py-3.5 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-colors bg-white">
                                        See Features
                                    </a>
                                </>
                            )}
                        </div>

                        {/* Hero dashboard mockup */}
                        <div className="mt-16 max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-indigo-100 border border-gray-100">
                            <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-red-400" />
                                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                                <span className="w-3 h-3 rounded-full bg-green-400" />
                                <span className="flex-1 mx-4 bg-gray-700 rounded text-xs text-gray-400 text-center py-0.5">
                                    central.hris.app/dashboard
                                </span>
                            </div>
                            <div className="bg-gray-50 p-6 grid grid-cols-4 gap-4">
                                <div className="col-span-1 bg-white rounded-xl p-4 border border-gray-100 space-y-3">
                                    {['Dashboard', 'Employees', 'Attendance', 'Payroll', 'Leave', 'Reports'].map((item) => (
                                        <div
                                            key={item}
                                            className={`text-xs font-medium px-3 py-2 rounded-lg ${
                                                item === 'Dashboard'
                                                    ? 'bg-indigo-600 text-white'
                                                    : 'text-gray-500 hover:bg-gray-50'
                                            }`}
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>
                                <div className="col-span-3 space-y-4">
                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            ['Total Employees', '1,248', '↑ 12%'],
                                            ['Present Today', '1,105', '↑ 88.5%'],
                                            ['Pending Leaves', '23', '↓ 5'],
                                        ].map(([label, val, change]) => (
                                            <div key={label} className="bg-white rounded-xl p-4 border border-gray-100">
                                                <p className="text-xs text-gray-400 mb-1">{label}</p>
                                                <p className="text-2xl font-bold text-gray-800">{val}</p>
                                                <p className="text-xs text-green-500 mt-1">{change}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-white rounded-xl p-4 border border-gray-100">
                                        <p className="text-xs font-semibold text-gray-700 mb-3">Recent Activity</p>
                                        <div className="space-y-2">
                                            {[
                                                ['Juan dela Cruz', 'Filed a sick leave', '2m ago', 'bg-blue-100 text-blue-600'],
                                                ['Rosa Mendoza', 'Completed onboarding', '1h ago', 'bg-green-100 text-green-600'],
                                                ['Mark Villanueva', 'Submitted timesheet', '3h ago', 'bg-purple-100 text-purple-600'],
                                            ].map(([name, action, time, color]) => (
                                                <div key={name} className="flex items-center gap-3">
                                                    <div className={`w-7 h-7 rounded-full ${color} text-xs font-bold flex items-center justify-center flex-shrink-0`}>
                                                        {name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <span className="text-xs font-medium text-gray-700">{name}</span>
                                                        <span className="text-xs text-gray-400"> — {action}</span>
                                                    </div>
                                                    <span className="text-xs text-gray-400 flex-shrink-0">{time}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Stats ── */}
                <section className="py-16 bg-indigo-600">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        {stats.map(({ value, label }) => (
                            <div key={label}>
                                <p className="text-4xl font-extrabold text-white">{value}</p>
                                <p className="text-indigo-200 text-sm mt-1">{label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── Features ── */}
                <section id="features" className="py-24 px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-3">Features</p>
                            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Everything HR, in One Place</h2>
                            <p className="text-gray-500 max-w-xl mx-auto">
                                From hiring to offboarding, Central HRIS gives your HR team the tools they need to work smarter.
                            </p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {features.map(({ icon, title, desc }) => (
                                <div
                                    key={title}
                                    className="group p-8 rounded-2xl border border-gray-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300 bg-white"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                                        {icon}
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── How It Works ── */}
                <section id="how-it-works" className="py-24 px-6 lg:px-8 bg-gray-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-3">How It Works</p>
                            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Up and Running in Minutes</h2>
                            <p className="text-gray-500 max-w-xl mx-auto">
                                No complicated setup. No lengthy onboarding. Just a powerful system ready to work on day one.
                            </p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-indigo-100" />
                            {steps.map(({ step, title, desc }) => (
                                <div key={step} className="relative text-center">
                                    <div className="w-16 h-16 rounded-2xl bg-white border-2 border-indigo-100 text-indigo-600 font-extrabold text-xl flex items-center justify-center mx-auto mb-5 shadow-sm">
                                        {step}
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Testimonials ── */}
                <section id="testimonials" className="py-24 px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-3">Testimonials</p>
                            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Trusted by HR Leaders</h2>
                            <p className="text-gray-500 max-w-xl mx-auto">
                                See what HR professionals say about managing their workforce with Central HRIS.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {testimonials.map(({ name, role, avatar, quote }) => (
                                <div
                                    key={name}
                                    className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg hover:shadow-gray-100 transition-shadow"
                                >
                                    <div className="flex gap-1 mb-5">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6">"{quote}"</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                                            {avatar}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900 text-sm">{name}</p>
                                            <p className="text-gray-400 text-xs">{role}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CTA ── */}
                <section className="py-24 px-6 lg:px-8 bg-indigo-600 relative overflow-hidden">
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500 rounded-full opacity-30" />
                        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-700 rounded-full opacity-30" />
                    </div>
                    <div className="relative max-w-3xl mx-auto text-center">
                        <h2 className="text-4xl font-extrabold text-white mb-4">Ready to Transform Your HR?</h2>
                        <p className="text-indigo-200 text-lg mb-10">
                            Join hundreds of companies already using Central HRIS to build better workplaces.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            {auth?.user ? (
                                <Link href={route('dashboard')} className="px-8 py-3.5 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg">
                                    Go to Dashboard →
                                </Link>
                            ) : (
                                <>
                                    <Link href={route('register')} className="px-8 py-3.5 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg">
                                        Get Started Free →
                                    </Link>
                                    <Link href={route('login')} className="px-8 py-3.5 border border-indigo-400 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors">
                                        Sign In
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </section>

                {/* ── Footer ── */}
                <footer className="bg-gray-900 text-gray-400 py-12 px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <span className="text-white font-bold text-lg">Central HRIS</span>
                            </div>
                            <div className="flex items-center gap-8 text-sm">
                                <a href="#features" className="hover:text-white transition-colors">Features</a>
                                <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
                                <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
                            </div>
                        </div>
                        <div className="border-t border-gray-800 pt-8 text-center text-sm">
                            <p>&copy; {new Date().getFullYear()} Central HRIS. All rights reserved.</p>
                        </div>
                    </div>
                </footer>

            </div>
        </>
    );
}
