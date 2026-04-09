import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const reviews = [
    { name: 'Juan dela Cruz', avatar: 'JD', dept: 'Engineering', cycle: 'Q1 2026', score: 4.5, rating: 'Excellent', status: 'Completed' },
    { name: 'Rosa Mendoza', avatar: 'RM', dept: 'HR & Admin', cycle: 'Q1 2026', score: 4.0, rating: 'Good', status: 'Completed' },
    { name: 'Mark Villanueva', avatar: 'MV', dept: 'Finance', cycle: 'Q1 2026', score: null, rating: '—', status: 'Pending' },
    { name: 'Ana Lim', avatar: 'AL', dept: 'Sales', cycle: 'Q1 2026', score: 4.8, rating: 'Outstanding', status: 'Completed' },
    { name: 'Carlo Reyes', avatar: 'CR', dept: 'Operations', cycle: 'Q1 2026', score: null, rating: '—', status: 'In Progress' },
];

const ratingColor = { Outstanding: 'text-emerald-600', Excellent: 'text-indigo-600', Good: 'text-blue-600', '—': 'text-gray-400' };
const statusColor = { Completed: 'bg-emerald-50 text-emerald-700', Pending: 'bg-amber-50 text-amber-700', 'In Progress': 'bg-blue-50 text-blue-700' };

const Stars = ({ score }) => (
    <div className="flex gap-0.5">
        {[1,2,3,4,5].map(i => (
            <svg key={i} className={`w-3.5 h-3.5 ${score && i <= Math.round(score) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ))}
    </div>
);

export default function Index() {
    return (
        <AuthenticatedLayout header="Performance">
            <Head title="Performance Reviews" />
            <PageHeader title="Performance Reviews" breadcrumbs={[{ label: 'Performance' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">+ New Cycle</button>}
            />
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            {['Employee','Department','Cycle','Score','Rating','Status',''].map(h => (
                                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {reviews.map(r => (
                            <tr key={r.name} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">{r.avatar}</div>
                                        <span className="font-medium text-gray-900">{r.name}</span>
                                    </div>
                                </td>
                                <td className="px-5 py-3.5 text-gray-500">{r.dept}</td>
                                <td className="px-5 py-3.5 text-gray-600">{r.cycle}</td>
                                <td className="px-5 py-3.5">
                                    <div className="space-y-0.5">
                                        <p className="font-bold text-gray-900">{r.score ?? '—'}</p>
                                        <Stars score={r.score} />
                                    </div>
                                </td>
                                <td className={`px-5 py-3.5 font-semibold ${ratingColor[r.rating]}`}>{r.rating}</td>
                                <td className="px-5 py-3.5"><span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[r.status]}`}>{r.status}</span></td>
                                <td className="px-5 py-3.5 text-right"><button className="text-xs text-indigo-600 font-semibold hover:underline">View</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
