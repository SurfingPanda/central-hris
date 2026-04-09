import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const programs = [
    { title: 'Safety & Compliance 2026', category: 'Compliance', enrolled: 1248, completed: 980, date: 'Apr 17, 2026', mode: 'Online', status: 'Active' },
    { title: 'Leadership Development', category: 'Leadership', enrolled: 45, completed: 30, date: 'May 5, 2026', mode: 'In-person', status: 'Active' },
    { title: 'Data Privacy & DICT', category: 'Compliance', enrolled: 1248, completed: 1100, date: 'Feb 14, 2026', mode: 'Online', status: 'Completed' },
    { title: 'Customer Service Excellence', category: 'Skills', enrolled: 280, completed: 0, date: 'Jun 1, 2026', mode: 'In-person', status: 'Upcoming' },
    { title: 'MS Excel Advanced', category: 'Technical', enrolled: 120, completed: 60, date: 'Mar 20, 2026', mode: 'Online', status: 'Active' },
];

const statusColor = { Active: 'bg-emerald-50 text-emerald-700', Completed: 'bg-gray-100 text-gray-500', Upcoming: 'bg-blue-50 text-blue-700' };
const modeColor = { Online: 'bg-indigo-50 text-indigo-600', 'In-person': 'bg-amber-50 text-amber-700' };

export default function Index() {
    return (
        <AuthenticatedLayout header="Training">
            <Head title="Training Programs" />
            <PageHeader title="Training Programs" breadcrumbs={[{ label: 'Training' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>New Program</button>}
            />
            <div className="space-y-3">
                {programs.map(p => {
                    const pct = Math.round((p.completed / p.enrolled) * 100);
                    return (
                        <div key={p.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-semibold text-gray-900">{p.title}</h3>
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${modeColor[p.mode]}`}>{p.mode}</span>
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusColor[p.status]}`}>{p.status}</span>
                                    </div>
                                    <p className="text-xs text-gray-400">{p.category} · Scheduled {p.date}</p>
                                </div>
                                <div className="flex items-center gap-4 flex-shrink-0">
                                    <div className="text-right">
                                        <p className="text-lg font-bold text-gray-900">{p.completed}<span className="text-gray-400 font-normal text-sm">/{p.enrolled}</span></p>
                                        <p className="text-[10px] text-gray-400">Completed</p>
                                    </div>
                                    <button className="text-xs text-indigo-600 font-semibold hover:underline">Manage</button>
                                </div>
                            </div>
                            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
                            </div>
                            <p className="text-[10px] text-gray-400 mt-1">{pct}% completion rate</p>
                        </div>
                    );
                })}
            </div>
        </AuthenticatedLayout>
    );
}
