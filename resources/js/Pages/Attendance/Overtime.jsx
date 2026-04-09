import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const records = [
    { name: 'Juan dela Cruz', avatar: 'JD', dept: 'Engineering', date: 'Apr 8, 2026', hours: '3h 00m', reason: 'Project deadline', status: 'Approved' },
    { name: 'Carlo Reyes', avatar: 'CR', dept: 'Operations', date: 'Apr 8, 2026', hours: '2h 30m', reason: 'Client delivery', status: 'Pending' },
    { name: 'Liza Torres', avatar: 'LT', dept: 'Engineering', date: 'Apr 7, 2026', hours: '1h 45m', reason: 'Bug fixes', status: 'Approved' },
    { name: 'Mark Villanueva', avatar: 'MV', dept: 'Finance', date: 'Apr 6, 2026', hours: '4h 00m', reason: 'Month-end closing', status: 'Approved' },
    { name: 'Paolo Cruz', avatar: 'PC', dept: 'Finance', date: 'Apr 5, 2026', hours: '2h 00m', reason: 'Audit preparation', status: 'Rejected' },
];

const statusColor = { Approved: 'bg-emerald-50 text-emerald-700', Pending: 'bg-amber-50 text-amber-700', Rejected: 'bg-red-50 text-red-600' };

export default function Overtime() {
    return (
        <AuthenticatedLayout header="Overtime">
            <Head title="Overtime" />
            <PageHeader title="Overtime Records" breadcrumbs={[{ label: 'Attendance', href: route('attendance.index') }, { label: 'Overtime' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">+ File Overtime</button>}
            />
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            {['Employee','Department','Date','OT Hours','Reason','Status',''].map(h => (
                                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {records.map(r => (
                            <tr key={r.name+r.date} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">{r.avatar}</div>
                                        <span className="font-medium text-gray-900">{r.name}</span>
                                    </div>
                                </td>
                                <td className="px-5 py-3.5 text-gray-500">{r.dept}</td>
                                <td className="px-5 py-3.5 text-gray-600">{r.date}</td>
                                <td className="px-5 py-3.5 font-semibold text-gray-900">{r.hours}</td>
                                <td className="px-5 py-3.5 text-gray-500 max-w-xs truncate">{r.reason}</td>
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
