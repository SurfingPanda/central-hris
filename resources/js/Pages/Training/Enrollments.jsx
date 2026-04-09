import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const enrollments = [
    { name: 'Juan dela Cruz', avatar: 'JD', program: 'Safety & Compliance 2026', enrolled: 'Apr 1', progress: 80, status: 'In Progress' },
    { name: 'Rosa Mendoza', avatar: 'RM', program: 'Leadership Development', enrolled: 'Mar 28', progress: 100, status: 'Completed' },
    { name: 'Mark Villanueva', avatar: 'MV', program: 'MS Excel Advanced', enrolled: 'Mar 15', progress: 60, status: 'In Progress' },
    { name: 'Ana Lim', avatar: 'AL', program: 'Leadership Development', enrolled: 'Mar 28', progress: 100, status: 'Completed' },
    { name: 'Carlo Reyes', avatar: 'CR', program: 'Safety & Compliance 2026', enrolled: 'Apr 1', progress: 0, status: 'Not Started' },
    { name: 'Liza Torres', avatar: 'LT', program: 'Safety & Compliance 2026', enrolled: 'Apr 1', progress: 100, status: 'Completed' },
];

const statusColor = { Completed: 'bg-emerald-50 text-emerald-700', 'In Progress': 'bg-blue-50 text-blue-700', 'Not Started': 'bg-gray-100 text-gray-500' };

export default function Enrollments() {
    return (
        <AuthenticatedLayout header="Enrollments">
            <Head title="Enrollments" />
            <PageHeader title="Enrollments" breadcrumbs={[{ label: 'Training', href: route('training.index') }, { label: 'Enrollments' }]} />
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            {['Employee','Program','Enrolled','Progress','Status'].map(h => (
                                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {enrollments.map(e => (
                            <tr key={e.name+e.program} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">{e.avatar}</div>
                                        <span className="font-medium text-gray-900">{e.name}</span>
                                    </div>
                                </td>
                                <td className="px-5 py-3.5 text-gray-600 max-w-xs truncate">{e.program}</td>
                                <td className="px-5 py-3.5 text-gray-400">{e.enrolled}</td>
                                <td className="px-5 py-3.5 w-40">
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div className={`h-full rounded-full ${e.progress === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`} style={{ width: `${e.progress}%` }} />
                                        </div>
                                        <span className="text-xs text-gray-500 w-8 text-right">{e.progress}%</span>
                                    </div>
                                </td>
                                <td className="px-5 py-3.5"><span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[e.status]}`}>{e.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
