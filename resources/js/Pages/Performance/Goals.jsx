import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const goals = [
    { title: 'Launch mobile app v2.0', owner: 'Juan dela Cruz', dept: 'Engineering', due: 'Jun 30, 2026', progress: 72, priority: 'High' },
    { title: 'Reduce payroll errors to <0.5%', owner: 'Mark Villanueva', dept: 'Finance', due: 'Mar 31, 2026', progress: 100, priority: 'High' },
    { title: 'Hire 50 engineers Q2', owner: 'Rosa Mendoza', dept: 'HR & Admin', due: 'Jun 30, 2026', progress: 40, priority: 'Medium' },
    { title: 'Grow sales by 20%', owner: 'Ana Lim', dept: 'Sales', due: 'Dec 31, 2026', progress: 35, priority: 'High' },
    { title: 'Implement ISO 9001 processes', owner: 'Carlo Reyes', dept: 'Operations', due: 'Sep 30, 2026', progress: 20, priority: 'Low' },
];

const priorityColor = { High: 'bg-red-50 text-red-600', Medium: 'bg-amber-50 text-amber-700', Low: 'bg-gray-100 text-gray-500' };
const progressColor = (p) => p === 100 ? 'bg-emerald-500' : p >= 60 ? 'bg-indigo-500' : p >= 30 ? 'bg-amber-400' : 'bg-red-400';

export default function Goals() {
    return (
        <AuthenticatedLayout header="Goals">
            <Head title="Goals" />
            <PageHeader title="Company Goals" breadcrumbs={[{ label: 'Performance', href: route('performance.index') }, { label: 'Goals' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>Add Goal</button>}
            />
            <div className="space-y-3">
                {goals.map(g => (
                    <div key={g.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-start justify-between gap-4 mb-3">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-semibold text-gray-900">{g.title}</h3>
                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${priorityColor[g.priority]}`}>{g.priority}</span>
                                </div>
                                <p className="text-xs text-gray-400">{g.owner} · {g.dept} · Due {g.due}</p>
                            </div>
                            <div className="text-right flex-shrink-0">
                                <p className="text-2xl font-extrabold text-gray-900">{g.progress}%</p>
                                <p className="text-xs text-gray-400">complete</p>
                            </div>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full transition-all ${progressColor(g.progress)}`} style={{ width: `${g.progress}%` }} />
                        </div>
                    </div>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
