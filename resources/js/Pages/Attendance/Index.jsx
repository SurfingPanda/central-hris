import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const records = [
    { name: 'Juan dela Cruz', avatar: 'JD', dept: 'Engineering', timeIn: '08:02 AM', timeOut: '05:15 PM', hours: '9h 13m', status: 'Present' },
    { name: 'Rosa Mendoza', avatar: 'RM', dept: 'HR & Admin', timeIn: '07:58 AM', timeOut: '05:00 PM', hours: '9h 02m', status: 'Present' },
    { name: 'Mark Villanueva', avatar: 'MV', dept: 'Finance', timeIn: '09:10 AM', timeOut: '—', hours: '—', status: 'Late' },
    { name: 'Ana Lim', avatar: 'AL', dept: 'Sales', timeIn: '—', timeOut: '—', hours: '—', status: 'On Leave' },
    { name: 'Carlo Reyes', avatar: 'CR', dept: 'Operations', timeIn: '08:00 AM', timeOut: '05:00 PM', hours: '9h 00m', status: 'Present' },
    { name: 'Liza Torres', avatar: 'LT', dept: 'Engineering', timeIn: '—', timeOut: '—', hours: '—', status: 'Absent' },
    { name: 'Paolo Cruz', avatar: 'PC', dept: 'Finance', timeIn: '08:30 AM', timeOut: '05:30 PM', hours: '9h 00m', status: 'Present' },
];

const statusColor = {
    Present: 'bg-emerald-50 text-emerald-700',
    Late: 'bg-amber-50 text-amber-700',
    Absent: 'bg-red-50 text-red-600',
    'On Leave': 'bg-blue-50 text-blue-700',
};

export default function Index() {
    return (
        <AuthenticatedLayout header="Attendance">
            <Head title="Attendance Log" />
            <PageHeader
                title="Attendance Log"
                breadcrumbs={[{ label: 'Attendance' }]}
                action={
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>
                        Export
                    </button>
                }
            />

            {/* Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
                {[['Present','1,105','text-emerald-600','bg-emerald-50'],['Late','58','text-amber-600','bg-amber-50'],['Absent','40','text-red-500','bg-red-50'],['On Leave','45','text-blue-600','bg-blue-50']].map(([l,v,tc,bg]) => (
                    <div key={l} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                        <p className="text-xs text-gray-400 mb-1">{l}</p>
                        <p className={`text-2xl font-extrabold ${tc}`}>{v}</p>
                    </div>
                ))}
            </div>

            {/* Filter */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <input type="date" defaultValue="2026-04-09" className="px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white" />
                <div className="relative flex-1">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input type="text" placeholder="Search employee…" className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white" />
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Department</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Time In</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Time Out</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Hours</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {records.map(r => (
                            <tr key={r.name} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center flex-shrink-0">{r.avatar}</div>
                                        <span className="font-medium text-gray-900">{r.name}</span>
                                    </div>
                                </td>
                                <td className="px-5 py-3.5 text-gray-500 hidden md:table-cell">{r.dept}</td>
                                <td className="px-5 py-3.5 text-gray-700 font-medium">{r.timeIn}</td>
                                <td className="px-5 py-3.5 text-gray-500 hidden sm:table-cell">{r.timeOut}</td>
                                <td className="px-5 py-3.5 text-gray-500 hidden lg:table-cell">{r.hours}</td>
                                <td className="px-5 py-3.5">
                                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[r.status]}`}>{r.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
