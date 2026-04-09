import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const departments = [
    { name: 'Engineering', head: 'James Reyes', count: 320, open: 5, color: 'bg-indigo-100 text-indigo-700' },
    { name: 'Sales', head: 'Ana Lim', count: 280, open: 8, color: 'bg-blue-100 text-blue-700' },
    { name: 'Operations', head: 'Carlo Reyes', count: 260, open: 3, color: 'bg-emerald-100 text-emerald-700' },
    { name: 'Finance', head: 'Mark Villanueva', count: 180, open: 2, color: 'bg-amber-100 text-amber-700' },
    { name: 'HR & Admin', head: 'Rosa Mendoza', count: 120, open: 1, color: 'bg-pink-100 text-pink-700' },
    { name: 'Marketing', head: 'Liza Torres', count: 88, open: 4, color: 'bg-purple-100 text-purple-700' },
];

export default function Departments() {
    return (
        <AuthenticatedLayout header="Departments">
            <Head title="Departments" />
            <PageHeader
                title="Departments"
                breadcrumbs={[
                    { label: 'Employees', href: route('employees.index') },
                    { label: 'Departments' },
                ]}
                action={
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                        New Department
                    </button>
                }
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {departments.map(dept => (
                    <div key={dept.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`w-10 h-10 rounded-xl ${dept.color} flex items-center justify-center text-lg font-bold`}>
                                {dept.name[0]}
                            </div>
                            <button className="text-gray-400 hover:text-gray-600 p-1">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
                            </button>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-0.5">{dept.name}</h3>
                        <p className="text-xs text-gray-400 mb-4">Head: {dept.head}</p>
                        <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                            <div className="text-center">
                                <p className="text-xl font-extrabold text-gray-900">{dept.count}</p>
                                <p className="text-[11px] text-gray-400">Employees</p>
                            </div>
                            <div className="text-center">
                                <p className="text-xl font-extrabold text-indigo-600">{dept.open}</p>
                                <p className="text-[11px] text-gray-400">Open Roles</p>
                            </div>
                            <button className="px-3 py-1.5 text-xs font-semibold text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors">
                                View
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
