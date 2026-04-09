import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const kpis = [
    { metric: 'Employee Retention Rate', value: '94.2%', target: '95%', trend: '+1.2%', positive: true },
    { metric: 'Time-to-Hire (avg)', value: '18 days', target: '15 days', trend: '-2 days', positive: true },
    { metric: 'Training Completion Rate', value: '87%', target: '90%', trend: '+5%', positive: true },
    { metric: 'Absenteeism Rate', value: '3.2%', target: '<3%', trend: '-0.5%', positive: false },
    { metric: 'Payroll Accuracy', value: '99.8%', target: '99.9%', trend: '0%', positive: true },
    { metric: 'Performance Review Completion', value: '78%', target: '100%', trend: '+10%', positive: true },
];

export default function KPI() {
    return (
        <AuthenticatedLayout header="KPIs">
            <Head title="KPIs" />
            <PageHeader title="Key Performance Indicators" breadcrumbs={[{ label: 'Performance', href: route('performance.index') }, { label: 'KPIs' }]} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {kpis.map(k => (
                    <div key={k.metric} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <p className="text-xs text-gray-400 font-medium mb-1">{k.metric}</p>
                        <p className="text-3xl font-extrabold text-gray-900 mb-1">{k.value}</p>
                        <p className="text-xs text-gray-400 mb-3">Target: <span className="text-gray-600 font-medium">{k.target}</span></p>
                        <div className="flex items-center gap-1.5 pt-3 border-t border-gray-50">
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${k.positive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                {k.trend}
                            </span>
                            <span className="text-xs text-gray-400">vs last quarter</span>
                        </div>
                    </div>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
