import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const runs = [
    { period: 'March 16–31, 2026', processed: 'Apr 1, 2026', employees: 1248, gross: '₱4,218,400', net: '₱3,640,200', status: 'Completed' },
    { period: 'March 1–15, 2026', processed: 'Mar 17, 2026', employees: 1248, gross: '₱4,198,000', net: '₱3,624,800', status: 'Completed' },
    { period: 'February 16–28, 2026', processed: 'Mar 1, 2026', employees: 1240, gross: '₱4,102,600', net: '₱3,540,100', status: 'Completed' },
    { period: 'April 1–15, 2026', processed: '—', employees: 1248, gross: '—', net: '—', status: 'Upcoming' },
];

const statusColor = { Completed: 'bg-emerald-50 text-emerald-700', Upcoming: 'bg-blue-50 text-blue-700', Processing: 'bg-amber-50 text-amber-700' };

export default function Index() {
    return (
        <AuthenticatedLayout header="Payroll">
            <Head title="Payroll Runs" />
            <PageHeader title="Payroll Runs" breadcrumbs={[{ label: 'Payroll' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">+ Run Payroll</button>}
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                {[['Total Payout (Apr)','₱4.2M','text-indigo-600'],['Employees Paid','1,248','text-emerald-600'],['Pending Items','3','text-amber-600']].map(([l,v,c]) => (
                    <div key={l} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <p className="text-xs text-gray-400 mb-1">{l}</p>
                        <p className={`text-3xl font-extrabold ${c}`}>{v}</p>
                    </div>
                ))}
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            {['Pay Period','Processed','Employees','Gross Pay','Net Pay','Status',''].map(h => (
                                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {runs.map(r => (
                            <tr key={r.period} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5 font-medium text-gray-900">{r.period}</td>
                                <td className="px-5 py-3.5 text-gray-500">{r.processed}</td>
                                <td className="px-5 py-3.5 text-gray-600">{r.employees.toLocaleString()}</td>
                                <td className="px-5 py-3.5 font-semibold text-gray-900">{r.gross}</td>
                                <td className="px-5 py-3.5 font-semibold text-emerald-600">{r.net}</td>
                                <td className="px-5 py-3.5"><span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[r.status]}`}>{r.status}</span></td>
                                <td className="px-5 py-3.5 text-right">
                                    <button className="text-xs text-indigo-600 font-semibold hover:underline">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
