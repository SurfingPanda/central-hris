import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const requests = [
    { name: 'Juan dela Cruz', avatar: 'JD', type: 'Sick Leave', dates: 'Apr 10–11, 2026', days: 2, reason: 'Medical checkup', filed: 'Apr 8', status: 'Pending' },
    { name: 'Maria Santos', avatar: 'MS', type: 'Vacation Leave', dates: 'Apr 14–18, 2026', days: 5, reason: 'Family vacation', filed: 'Apr 5', status: 'Approved' },
    { name: 'Paolo Cruz', avatar: 'PC', type: 'Emergency Leave', dates: 'Apr 10, 2026', days: 1, reason: 'Family emergency', filed: 'Apr 9', status: 'Pending' },
    { name: 'Liza Torres', avatar: 'LT', type: 'Vacation Leave', dates: 'Apr 20–22, 2026', days: 3, reason: 'Personal', filed: 'Apr 7', status: 'Approved' },
    { name: 'Carlo Reyes', avatar: 'CR', type: 'Sick Leave', dates: 'Apr 9, 2026', days: 1, reason: 'Not feeling well', filed: 'Apr 9', status: 'Rejected' },
];

const statusColor = { Approved: 'bg-emerald-50 text-emerald-700', Pending: 'bg-amber-50 text-amber-700', Rejected: 'bg-red-50 text-red-600' };

export default function Index() {
    return (
        <AuthenticatedLayout header="Leave">
            <Head title="Leave Requests" />
            <PageHeader title="Leave Requests" breadcrumbs={[{ label: 'Leave' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">+ File Leave</button>}
            />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
                {[['Pending','3','text-amber-600'],['Approved','18','text-emerald-600'],['Rejected','2','text-red-500'],['This Month','23','text-indigo-600']].map(([l,v,c]) => (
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
                            {['Employee','Leave Type','Dates','Days','Reason','Filed','Status',''].map(h => (
                                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {requests.map(r => (
                            <tr key={r.name+r.dates} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">{r.avatar}</div>
                                        <span className="font-medium text-gray-900">{r.name}</span>
                                    </div>
                                </td>
                                <td className="px-5 py-3.5 text-gray-600">{r.type}</td>
                                <td className="px-5 py-3.5 text-gray-600 whitespace-nowrap">{r.dates}</td>
                                <td className="px-5 py-3.5 font-semibold text-gray-900">{r.days}</td>
                                <td className="px-5 py-3.5 text-gray-500 max-w-[160px] truncate">{r.reason}</td>
                                <td className="px-5 py-3.5 text-gray-400">{r.filed}</td>
                                <td className="px-5 py-3.5"><span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[r.status]}`}>{r.status}</span></td>
                                <td className="px-5 py-3.5 text-right">
                                    {r.status === 'Pending' && (
                                        <div className="flex gap-1 justify-end">
                                            <button className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 hover:bg-emerald-200 flex items-center justify-center"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg></button>
                                            <button className="w-7 h-7 rounded-lg bg-red-100 text-red-500 hover:bg-red-200 flex items-center justify-center"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg></button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
