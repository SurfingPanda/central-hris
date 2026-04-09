import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const types = [
    { name: 'Vacation Leave', days: 15, paid: true, carryover: true, desc: 'Annual paid time off for rest and recreation.' },
    { name: 'Sick Leave', days: 15, paid: true, carryover: false, desc: 'For illness, injury, or medical appointments.' },
    { name: 'Emergency Leave', days: 5, paid: true, carryover: false, desc: 'For unforeseen personal or family emergencies.' },
    { name: 'Maternity Leave', days: 105, paid: true, carryover: false, desc: 'For female employees before and after childbirth.' },
    { name: 'Paternity Leave', days: 7, paid: true, carryover: false, desc: 'For male employees upon birth of a legitimate child.' },
    { name: 'Solo Parent Leave', days: 7, paid: true, carryover: false, desc: 'Additional leave for solo parents per RA 8972.' },
    { name: 'Unpaid Leave', days: 0, paid: false, carryover: false, desc: 'Leave without pay approved by management.' },
];

export default function Types() {
    return (
        <AuthenticatedLayout header="Leave Types">
            <Head title="Leave Types" />
            <PageHeader title="Leave Types" breadcrumbs={[{ label: 'Leave', href: route('leave.index') }, { label: 'Leave Types' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>Add Type</button>}
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {types.map(t => (
                    <div key={t.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-start justify-between mb-3">
                            <h3 className="font-bold text-gray-900 text-sm">{t.name}</h3>
                            <button className="text-gray-400 hover:text-gray-600 p-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button>
                        </div>
                        <p className="text-xs text-gray-400 mb-4 leading-relaxed">{t.desc}</p>
                        <div className="flex items-center gap-3 text-xs flex-wrap">
                            <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold">
                                {t.days === 0 ? 'Unlimited' : `${t.days} days/yr`}
                            </span>
                            <span className={`px-2.5 py-1 rounded-lg font-semibold ${t.paid ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                                {t.paid ? 'Paid' : 'Unpaid'}
                            </span>
                            {t.carryover && <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-semibold">Carry-over</span>}
                        </div>
                    </div>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
