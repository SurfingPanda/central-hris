import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

const stats = [
    {
        label: 'Total Employees',
        value: '1,248',
        change: '+12 this month',
        positive: true,
        color: 'bg-indigo-50 text-indigo-600',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    },
    {
        label: 'Present Today',
        value: '1,105',
        change: '88.5% attendance',
        positive: true,
        color: 'bg-emerald-50 text-emerald-600',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        label: 'Pending Leaves',
        value: '23',
        change: '5 urgent',
        positive: false,
        color: 'bg-amber-50 text-amber-600',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
        ),
    },
    {
        label: 'Payroll This Month',
        value: '₱4.2M',
        change: 'Processed on Apr 1',
        positive: true,
        color: 'bg-blue-50 text-blue-600',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
];

const recentActivity = [
    { name: 'Juan dela Cruz', action: 'Filed a sick leave', time: '2 min ago', type: 'leave', color: 'bg-amber-100 text-amber-700' },
    { name: 'Rosa Mendoza', action: 'Completed onboarding', time: '1 hr ago', type: 'onboard', color: 'bg-emerald-100 text-emerald-700' },
    { name: 'Mark Villanueva', action: 'Submitted timesheet', time: '3 hr ago', type: 'time', color: 'bg-blue-100 text-blue-700' },
    { name: 'Ana Lim', action: 'Performance review done', time: '5 hr ago', type: 'review', color: 'bg-purple-100 text-purple-700' },
    { name: 'Carlo Reyes', action: 'Updated profile info', time: 'Yesterday', type: 'profile', color: 'bg-indigo-100 text-indigo-700' },
    { name: 'Liza Torres', action: 'Training completed', time: 'Yesterday', type: 'training', color: 'bg-pink-100 text-pink-700' },
];

const pendingLeaves = [
    { name: 'Juan dela Cruz', dept: 'Engineering', type: 'Sick Leave', dates: 'Apr 10–11', days: 2, avatar: 'JD' },
    { name: 'Maria Santos', dept: 'Finance', type: 'Vacation Leave', dates: 'Apr 14–18', days: 5, avatar: 'MS' },
    { name: 'Paolo Cruz', dept: 'HR', type: 'Emergency Leave', dates: 'Apr 10', days: 1, avatar: 'PC' },
];

const departments = [
    { name: 'Engineering', count: 320, pct: 26 },
    { name: 'Sales', count: 280, pct: 22 },
    { name: 'Operations', count: 260, pct: 21 },
    { name: 'Finance', count: 180, pct: 14 },
    { name: 'HR & Admin', count: 120, pct: 10 },
    { name: 'Others', count: 88, pct: 7 },
];

const deptColors = [
    'bg-indigo-500', 'bg-blue-500', 'bg-emerald-500',
    'bg-amber-500', 'bg-pink-500', 'bg-gray-400',
];

const upcomingEvents = [
    { title: 'Payroll Cutoff', date: 'Apr 15', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    { title: 'Safety Training', date: 'Apr 17', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    { title: 'Q1 Performance Reviews Due', date: 'Apr 20', color: 'bg-purple-100 text-purple-700 border-purple-200' },
    { title: 'Town Hall Meeting', date: 'Apr 25', color: 'bg-amber-100 text-amber-700 border-amber-200' },
];

export default function Dashboard() {
    return (
        <AuthenticatedLayout header="Dashboard">
            <Head title="Dashboard" />

            <div className="space-y-6">

                {/* Welcome banner */}
                <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-500 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <p className="text-indigo-200 text-sm font-medium">Wednesday, April 9, 2026</p>
                        <h2 className="text-white text-2xl font-extrabold mt-0.5">Good morning, Super Admin 👋</h2>
                        <p className="text-indigo-200 text-sm mt-1">Here's what's happening with your workforce today.</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                        <button className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold rounded-xl transition-colors">
                            Generate Report
                        </button>
                        <button className="px-4 py-2 bg-white text-indigo-600 text-sm font-semibold rounded-xl hover:bg-indigo-50 transition-colors shadow">
                            + Add Employee
                        </button>
                    </div>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {stats.map(({ label, value, change, positive, color, icon }) => (
                        <div key={label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-xs text-gray-400 font-medium">{label}</p>
                                    <p className="text-3xl font-extrabold text-gray-900 mt-1">{value}</p>
                                </div>
                                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                                    {icon}
                                </div>
                            </div>
                            <p className={`text-xs mt-3 font-medium ${positive ? 'text-emerald-600' : 'text-amber-600'}`}>
                                {positive ? '↑' : '⚠'} {change}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Middle row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                    {/* Department breakdown */}
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="font-bold text-gray-900 text-sm">Workforce by Department</h3>
                            <span className="text-xs text-gray-400">1,248 total</span>
                        </div>
                        <div className="space-y-3">
                            {departments.map(({ name, count, pct }, i) => (
                                <div key={name}>
                                    <div className="flex items-center justify-between text-xs mb-1">
                                        <span className="text-gray-600 font-medium">{name}</span>
                                        <span className="text-gray-400">{count} · {pct}%</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${deptColors[i]}`}
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Attendance ring + quick stats */}
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col">
                        <h3 className="font-bold text-gray-900 text-sm mb-4">Today's Attendance</h3>
                        <div className="flex-1 flex flex-col items-center justify-center gap-4">
                            {/* Simple donut via conic-gradient */}
                            <div
                                className="w-36 h-36 rounded-full flex items-center justify-center relative flex-shrink-0"
                                style={{
                                    background: 'conic-gradient(#4f46e5 0% 88.5%, #e0e7ff 88.5% 100%)',
                                }}
                            >
                                <div className="w-24 h-24 bg-white rounded-full flex flex-col items-center justify-center">
                                    <span className="text-2xl font-extrabold text-gray-900">88.5%</span>
                                    <span className="text-xs text-gray-400">Present</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 w-full gap-2 text-center">
                                {[
                                    ['1,105', 'Present', 'text-indigo-600'],
                                    ['98', 'Absent', 'text-red-500'],
                                    ['45', 'On Leave', 'text-amber-500'],
                                ].map(([val, lbl, cls]) => (
                                    <div key={lbl} className="bg-gray-50 rounded-xl py-2">
                                        <p className={`text-lg font-extrabold ${cls}`}>{val}</p>
                                        <p className="text-[10px] text-gray-400">{lbl}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Upcoming events */}
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="font-bold text-gray-900 text-sm">Upcoming Events</h3>
                            <button className="text-xs text-indigo-600 font-semibold hover:underline">View all</button>
                        </div>
                        <div className="space-y-3">
                            {upcomingEvents.map(({ title, date, color }) => (
                                <div key={title} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border ${color}`}>
                                    <div className="text-center flex-shrink-0 w-10">
                                        <p className="text-[10px] font-semibold uppercase leading-none">{date.split(' ')[0]}</p>
                                        <p className="text-lg font-extrabold leading-none">{date.split(' ')[1]}</p>
                                    </div>
                                    <p className="text-sm font-medium">{title}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                    {/* Pending leave requests */}
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="font-bold text-gray-900 text-sm">Pending Leave Requests</h3>
                            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">{pendingLeaves.length} pending</span>
                        </div>
                        <div className="space-y-3">
                            {pendingLeaves.map(({ name, dept, type, dates, days, avatar }) => (
                                <div key={name} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                                    <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
                                        {avatar}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-gray-900 truncate">{name}</p>
                                        <p className="text-xs text-gray-400">{dept} · {type}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className="text-xs font-medium text-gray-700">{dates}</p>
                                        <p className="text-xs text-gray-400">{days} day{days > 1 ? 's' : ''}</p>
                                    </div>
                                    <div className="flex gap-1 flex-shrink-0">
                                        <button className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 hover:bg-emerald-200 flex items-center justify-center transition-colors" title="Approve">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </button>
                                        <button className="w-7 h-7 rounded-lg bg-red-100 text-red-500 hover:bg-red-200 flex items-center justify-center transition-colors" title="Reject">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="mt-3 w-full text-center text-xs font-semibold text-indigo-600 hover:text-indigo-700 py-2 hover:bg-indigo-50 rounded-xl transition-colors">
                            View all leave requests →
                        </button>
                    </div>

                    {/* Recent activity */}
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="font-bold text-gray-900 text-sm">Recent Activity</h3>
                            <button className="text-xs text-indigo-600 font-semibold hover:underline">View all</button>
                        </div>
                        <div className="space-y-1">
                            {recentActivity.map(({ name, action, time, color }) => (
                                <div key={name + action} className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                                    <div className={`w-8 h-8 rounded-full ${color} text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5`}>
                                        {name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-gray-800">
                                            <span className="font-semibold">{name}</span>{' '}
                                            <span className="text-gray-500">{action}</span>
                                        </p>
                                        <p className="text-xs text-gray-400 mt-0.5">{time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}
