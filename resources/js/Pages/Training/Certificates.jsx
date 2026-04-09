import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const certs = [
    { name: 'Juan dela Cruz', avatar: 'JD', program: 'Data Privacy & DICT', issued: 'Feb 28, 2026', expires: 'Feb 28, 2028', id: 'CERT-2026-001' },
    { name: 'Rosa Mendoza', avatar: 'RM', program: 'Leadership Development', issued: 'Apr 2, 2026', expires: 'N/A', id: 'CERT-2026-002' },
    { name: 'Ana Lim', avatar: 'AL', program: 'Leadership Development', issued: 'Apr 2, 2026', expires: 'N/A', id: 'CERT-2026-003' },
    { name: 'Liza Torres', avatar: 'LT', program: 'Safety & Compliance 2026', issued: 'Apr 5, 2026', expires: 'Apr 5, 2027', id: 'CERT-2026-004' },
    { name: 'Mark Villanueva', avatar: 'MV', program: 'Data Privacy & DICT', issued: 'Feb 28, 2026', expires: 'Feb 28, 2028', id: 'CERT-2026-005' },
];

export default function Certificates() {
    return (
        <AuthenticatedLayout header="Certificates">
            <Head title="Certificates" />
            <PageHeader title="Certificates Issued" breadcrumbs={[{ label: 'Training', href: route('training.index') }, { label: 'Certificates' }]} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {certs.map(c => (
                    <div key={c.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-50 rounded-bl-3xl" />
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center flex-shrink-0">{c.avatar}</div>
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm">{c.name}</p>
                                    <p className="text-[10px] text-gray-400 font-mono">{c.id}</p>
                                </div>
                            </div>
                            <p className="text-sm font-semibold text-indigo-600 mb-3">{c.program}</p>
                            <div className="flex justify-between text-xs text-gray-400 pt-3 border-t border-gray-50">
                                <div><p className="font-medium text-gray-600">Issued</p><p>{c.issued}</p></div>
                                <div className="text-right"><p className="font-medium text-gray-600">Expires</p><p>{c.expires}</p></div>
                            </div>
                            <button className="mt-3 w-full text-xs font-semibold text-indigo-600 border border-indigo-200 rounded-lg py-1.5 hover:bg-indigo-50 transition-colors">
                                Download PDF
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
