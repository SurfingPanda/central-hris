import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head, Link } from '@inertiajs/react';

const reports = [
    { title: 'Attendance Report', desc: 'Daily, weekly & monthly attendance summaries with absence tracking.', href: 'reports.attendance', color: 'bg-indigo-50 text-indigo-600', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> },
    { title: 'Payroll Report', desc: 'Full payroll summaries, cost breakdowns, and per-employee pay history.', href: 'reports.payroll', color: 'bg-emerald-50 text-emerald-600', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    { title: 'Leave Summary', desc: 'Leave utilization, balances, and trends across departments.', href: 'reports.index', color: 'bg-amber-50 text-amber-600', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg> },
    { title: 'Workforce Analytics', desc: 'Headcount, turnover, and org structure analytics.', href: 'reports.index', color: 'bg-purple-50 text-purple-600', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
];

export default function Index() {
    return (
        <AuthenticatedLayout header="Reports">
            <Head title="Reports" />
            <PageHeader title="Reports" breadcrumbs={[{ label: 'Reports' }]} />
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {reports.map(r => (
                    <Link key={r.title} href={route(r.href)} className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-indigo-100 transition-all">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${r.color}`}>{r.icon}</div>
                        <h3 className="font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">{r.title}</h3>
                        <p className="text-sm text-gray-400">{r.desc}</p>
                        <p className="text-xs font-semibold text-indigo-600 mt-3">Generate Report →</p>
                    </Link>
                ))}
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">Recent Reports</h3>
                <div className="space-y-2">
                    {[
                        ['Attendance Report — March 2026', 'Apr 1, 2026', 'Excel'],
                        ['Payroll Summary — Mar 16–31', 'Apr 1, 2026', 'PDF'],
                        ['Leave Utilization Q1 2026', 'Mar 31, 2026', 'PDF'],
                        ['Headcount Report — March 2026', 'Mar 31, 2026', 'Excel'],
                    ].map(([name, date, fmt]) => (
                        <div key={name} className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${fmt === 'PDF' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-700'}`}>{fmt}</span>
                                <span className="text-sm text-gray-700">{name}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xs text-gray-400">{date}</span>
                                <button className="text-xs font-semibold text-indigo-600 hover:underline">Download</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
