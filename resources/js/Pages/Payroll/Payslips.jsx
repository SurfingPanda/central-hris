import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const payslips = [
    { name: 'Juan dela Cruz', avatar: 'JD', period: 'Mar 16–31, 2026', basic: '₱17,500', allowances: '₱2,000', deductions: '₱3,200', net: '₱16,300' },
    { name: 'Rosa Mendoza', avatar: 'RM', period: 'Mar 16–31, 2026', basic: '₱15,000', allowances: '₱1,500', deductions: '₱2,800', net: '₱13,700' },
    { name: 'Mark Villanueva', avatar: 'MV', period: 'Mar 16–31, 2026', basic: '₱22,000', allowances: '₱3,000', deductions: '₱4,500', net: '₱20,500' },
    { name: 'Ana Lim', avatar: 'AL', period: 'Mar 16–31, 2026', basic: '₱30,000', allowances: '₱5,000', deductions: '₱6,800', net: '₱28,200' },
    { name: 'Carlo Reyes', avatar: 'CR', period: 'Mar 16–31, 2026', basic: '₱18,000', allowances: '₱2,500', deductions: '₱3,400', net: '₱17,100' },
];

export default function Payslips() {
    return (
        <AuthenticatedLayout header="Pay Slips">
            <Head title="Pay Slips" />
            <PageHeader title="Pay Slips" breadcrumbs={[{ label: 'Payroll', href: route('payroll.index') }, { label: 'Pay Slips' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>Export All</button>}
            />
            <div className="flex gap-3 mb-4">
                <select className="px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-gray-600">
                    <option>Mar 16–31, 2026</option><option>Mar 1–15, 2026</option><option>Feb 16–28, 2026</option>
                </select>
                <div className="relative flex-1">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input type="text" placeholder="Search employee…" className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white" />
                </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            {['Employee','Pay Period','Basic Pay','Allowances','Deductions','Net Pay',''].map(h => (
                                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {payslips.map(p => (
                            <tr key={p.name} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">{p.avatar}</div>
                                        <span className="font-medium text-gray-900">{p.name}</span>
                                    </div>
                                </td>
                                <td className="px-5 py-3.5 text-gray-500">{p.period}</td>
                                <td className="px-5 py-3.5 text-gray-700">{p.basic}</td>
                                <td className="px-5 py-3.5 text-emerald-600">{p.allowances}</td>
                                <td className="px-5 py-3.5 text-red-500">{p.deductions}</td>
                                <td className="px-5 py-3.5 font-bold text-gray-900">{p.net}</td>
                                <td className="px-5 py-3.5 text-right">
                                    <button className="text-xs text-indigo-600 font-semibold hover:underline">Download</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
