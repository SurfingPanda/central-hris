import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const summary = [
    { dept: 'Engineering', present: 310, absent: 5, late: 5, onLeave: 0, total: 320 },
    { dept: 'Sales', present: 265, absent: 8, late: 4, onLeave: 3, total: 280 },
    { dept: 'Operations', present: 248, absent: 6, late: 3, onLeave: 3, total: 260 },
    { dept: 'Finance', present: 172, absent: 3, late: 2, onLeave: 3, total: 180 },
    { dept: 'HR & Admin', present: 110, absent: 4, late: 4, onLeave: 2, total: 120 },
];

export default function Attendance() {
    return (
        <AuthenticatedLayout header="Attendance Report">
            <Head title="Attendance Report" />
            <PageHeader title="Attendance Report" breadcrumbs={[{ label: 'Reports', href: route('reports.index') }, { label: 'Attendance Report' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>Export Excel</button>}
            />
            <div className="flex gap-3 mb-5">
                <select className="px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-gray-600">
                    <option>April 2026</option><option>March 2026</option><option>February 2026</option>
                </select>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
                {[['Attendance Rate','88.5%','text-emerald-600'],['Total Absent','26','text-red-500'],['Total Late','18','text-amber-600'],['On Leave','11','text-blue-600']].map(([l,v,c]) => (
                    <div key={l} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                        <p className="text-xs text-gray-400 mb-1">{l}</p>
                        <p className={`text-2xl font-extrabold ${c}`}>{v}</p>
                    </div>
                ))}
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            {['Department','Total','Present','Absent','Late','On Leave','Rate'].map(h => (
                                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {summary.map(s => (
                            <tr key={s.dept} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5 font-medium text-gray-900">{s.dept}</td>
                                <td className="px-5 py-3.5 text-gray-600">{s.total}</td>
                                <td className="px-5 py-3.5 text-emerald-600 font-semibold">{s.present}</td>
                                <td className="px-5 py-3.5 text-red-500 font-semibold">{s.absent}</td>
                                <td className="px-5 py-3.5 text-amber-600 font-semibold">{s.late}</td>
                                <td className="px-5 py-3.5 text-blue-600 font-semibold">{s.onLeave}</td>
                                <td className="px-5 py-3.5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${Math.round((s.present/s.total)*100)}%` }} />
                                        </div>
                                        <span className="text-xs font-semibold text-gray-700">{Math.round((s.present/s.total)*100)}%</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
