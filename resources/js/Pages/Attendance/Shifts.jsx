import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const shifts = [
    { name: 'Morning Shift', time: '6:00 AM – 2:00 PM', days: 'Mon – Fri', employees: 320, color: 'bg-amber-100 text-amber-700' },
    { name: 'Day Shift', time: '8:00 AM – 5:00 PM', days: 'Mon – Fri', employees: 680, color: 'bg-indigo-100 text-indigo-700' },
    { name: 'Afternoon Shift', time: '2:00 PM – 10:00 PM', days: 'Mon – Sat', employees: 148, color: 'bg-blue-100 text-blue-700' },
    { name: 'Night Shift', time: '10:00 PM – 6:00 AM', days: 'Daily', employees: 100, color: 'bg-purple-100 text-purple-700' },
];

export default function Shifts() {
    return (
        <AuthenticatedLayout header="Work Shifts">
            <Head title="Work Shifts" />
            <PageHeader title="Work Shifts" breadcrumbs={[{ label: 'Attendance', href: route('attendance.index') }, { label: 'Work Shifts' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>New Shift</button>}
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {shifts.map(s => (
                    <div key={s.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-semibold mb-3 ${s.color}`}>{s.name}</div>
                        <p className="text-lg font-bold text-gray-900 mb-1">{s.time}</p>
                        <p className="text-xs text-gray-400 mb-3">{s.days}</p>
                        <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                            <span className="text-sm font-semibold text-gray-700">{s.employees} employees</span>
                            <button className="text-xs text-indigo-600 font-semibold hover:underline">Manage</button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-bold text-gray-900 mb-4">Weekly Schedule Overview</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="text-left py-2 pr-4 font-semibold text-gray-500">Shift</th>
                                {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
                                    <th key={d} className="px-3 py-2 text-center font-semibold text-gray-500">{d}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {shifts.map(s => (
                                <tr key={s.name}>
                                    <td className="py-2.5 pr-4 font-medium text-gray-700">{s.name}</td>
                                    {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => {
                                        const active = s.days.includes('Daily') || (s.days.includes('Mon') && ['Mon','Tue','Wed','Thu','Fri'].includes(d)) || (s.days.includes('Sat') && d === 'Sat');
                                        return (
                                            <td key={d} className="px-3 py-2.5 text-center">
                                                {active ? <span className={`inline-block w-5 h-5 rounded ${s.color} text-[10px] font-bold flex items-center justify-center`}>✓</span> : <span className="text-gray-200">—</span>}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
