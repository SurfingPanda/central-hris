import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const summary = [
    { dept: 'Engineering', headcount: 320, gross: '₱1,824,000', deductions: '₱365,000', net: '₱1,459,000' },
    { dept: 'Sales', headcount: 280, gross: '₱1,260,000', deductions: '₱248,000', net: '₱1,012,000' },
    { dept: 'Operations', headcount: 260, gross: '₱910,000', deductions: '₱182,000', net: '₱728,000' },
    { dept: 'Finance', headcount: 180, gross: '₱756,000', deductions: '₱151,000', net: '₱605,000' },
    { dept: 'HR & Admin', headcount: 120, gross: '₱480,000', deductions: '₱96,000', net: '₱384,000' },
];

export default function Payroll() {
    return (
        <AuthenticatedLayout header="Payroll Report">
            <Head title="Payroll Report" />
            <PageHeader title="Payroll Report" breadcrumbs={[{ label: 'Reports', href: route('reports.index') }, { label: 'Payroll Report' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>Export PDF</button>}
            />
            <div className="flex gap-3 mb-5">
                <select className="px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-gray-600">
                    <option>March 16–31, 2026</option><option>March 1–15, 2026</option><option>February 16–28, 2026</option>
                </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                {[['Total Gross Pay','₱5,230,000','text-gray-900'],['Total Deductions','₱1,042,000','text-red-500'],['Total Net Pay','₱4,188,000','text-emerald-600']].map(([l,v,c]) => (
                    <div key={l} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                        <p className="text-xs text-gray-400 mb-1">{l}</p>
                        <p className={`text-3xl font-extrabold ${c}`}>{v}</p>
                    </div>
                ))}
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            {['Department','Headcount','Gross Pay','Deductions','Net Pay'].map(h => (
                                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {summary.map(s => (
                            <tr key={s.dept} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5 font-medium text-gray-900">{s.dept}</td>
                                <td className="px-5 py-3.5 text-gray-600">{s.headcount}</td>
                                <td className="px-5 py-3.5 font-semibold text-gray-900">{s.gross}</td>
                                <td className="px-5 py-3.5 text-red-500">{s.deductions}</td>
                                <td className="px-5 py-3.5 font-bold text-emerald-600">{s.net}</td>
                            </tr>
                        ))}
                        <tr className="bg-gray-50 border-t border-gray-200">
                            <td className="px-5 py-3.5 font-bold text-gray-900">Total</td>
                            <td className="px-5 py-3.5 font-bold text-gray-900">1,160</td>
                            <td className="px-5 py-3.5 font-bold text-gray-900">₱5,230,000</td>
                            <td className="px-5 py-3.5 font-bold text-red-500">₱1,042,000</td>
                            <td className="px-5 py-3.5 font-bold text-emerald-600">₱4,188,000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
