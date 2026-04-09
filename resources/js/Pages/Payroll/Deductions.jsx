import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const deductions = [
    { name: 'SSS Contribution', type: 'Government', rate: '4.5%', cap: '₱900/mo', mandatory: true },
    { name: 'PhilHealth', type: 'Government', rate: '2.0%', cap: '₱400/mo', mandatory: true },
    { name: 'Pag-IBIG', type: 'Government', rate: '2.0%', cap: '₱200/mo', mandatory: true },
    { name: 'Withholding Tax', type: 'Government', rate: 'BIR Table', cap: '—', mandatory: true },
    { name: 'HMO Premium', type: 'Benefit', rate: '₱500 flat', cap: '—', mandatory: false },
    { name: 'Loan Repayment', type: 'Loan', rate: 'Per agreement', cap: '—', mandatory: false },
];

export default function Deductions() {
    return (
        <AuthenticatedLayout header="Deductions">
            <Head title="Deductions" />
            <PageHeader title="Deductions" breadcrumbs={[{ label: 'Payroll', href: route('payroll.index') }, { label: 'Deductions' }]}
                action={<button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>Add Deduction</button>}
            />
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            {['Deduction','Type','Rate/Amount','Monthly Cap','Required',''].map(h => (
                                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {deductions.map(d => (
                            <tr key={d.name} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5 font-medium text-gray-900">{d.name}</td>
                                <td className="px-5 py-3.5"><span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">{d.type}</span></td>
                                <td className="px-5 py-3.5 text-gray-700">{d.rate}</td>
                                <td className="px-5 py-3.5 text-gray-500">{d.cap}</td>
                                <td className="px-5 py-3.5">
                                    {d.mandatory
                                        ? <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-600">Mandatory</span>
                                        : <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500">Optional</span>}
                                </td>
                                <td className="px-5 py-3.5 text-right">
                                    <button className="text-xs text-indigo-600 font-semibold hover:underline">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
