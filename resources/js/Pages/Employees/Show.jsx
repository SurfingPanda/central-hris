import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head, Link, router } from '@inertiajs/react';
import defaultEmployees from '@/data/employees';

const statusBadge = {
    Active:     'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
    'On Leave': 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
    Inactive:   'bg-gray-100 text-gray-500 ring-1 ring-gray-200',
};

const typeBadge = {
    Regular:      'bg-indigo-50 text-indigo-600',
    Probationary: 'bg-blue-50 text-blue-600',
    Contractual:  'bg-orange-50 text-orange-600',
    'Part-time':  'bg-purple-50 text-purple-600',
};

const deptColors = {
    Engineering:  'text-indigo-600',
    'HR & Admin':  'text-pink-600',
    Finance:       'text-amber-600',
    Sales:         'text-emerald-600',
    Operations:    'text-blue-600',
};

const InfoRow = ({ label, value }) => (
    <div className="flex flex-col gap-0.5 py-3 border-b border-gray-50 last:border-0">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{label}</span>
        <span className="text-sm text-gray-800 dark:text-gray-200 font-medium">{value || <span className="text-gray-300 font-normal italic">Not provided</span>}</span>
    </div>
);

export default function Show({ employeeId }) {
    const emp = defaultEmployees.find(e => e.id === employeeId);

    if (!emp) {
        return (
            <AuthenticatedLayout header="Employees">
                <Head title="Employee Not Found" />
                <div className="flex flex-col items-center justify-center py-32 text-gray-400">
                    <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-lg font-semibold text-gray-500">Employee not found</p>
                    <Link href={route('employees.index')} className="mt-4 text-sm text-indigo-600 hover:underline">
                        Back to Employee List
                    </Link>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout header="Employees">
            <Head title={emp.name} />

            <PageHeader
                title={emp.name}
                breadcrumbs={[
                    { label: 'Employees', href: route('employees.index') },
                    { label: emp.name },
                ]}
                action={
                    <button
                        onClick={() => router.visit(route('employees.edit', emp.id))}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit Employee
                    </button>
                }
            />

            <div className="flex gap-6 items-start">
                {/* Left: Profile Card */}
                <div className="w-64 flex-shrink-0 space-y-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6 flex flex-col items-center text-center">
                        <div className={`w-20 h-20 rounded-2xl ${emp.avatarColor} text-2xl font-bold flex items-center justify-center mb-4`}>
                            {emp.avatar}
                        </div>
                        <h2 className="text-base font-bold text-gray-900 dark:text-gray-100">{emp.name}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{emp.position}</p>
                        <span className={`mt-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusBadge[emp.status]}`}>
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${emp.status === 'Active' ? 'bg-emerald-500' : emp.status === 'On Leave' ? 'bg-amber-500' : 'bg-gray-400'}`} />
                            {emp.status}
                        </span>

                        <div className="w-full mt-5 pt-5 border-t border-gray-100 space-y-2 text-left">
                            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span className="truncate">{emp.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span>{emp.phone}</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-4 space-y-2">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick Actions</p>
                        <button
                            onClick={() => router.visit(route('employees.edit', emp.id))}
                            className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-700 rounded-xl transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            Edit Profile
                        </button>
                        <Link
                            href={route('employees.index')}
                            className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                            Back to List
                        </Link>
                    </div>
                </div>

                {/* Right: Details */}
                <div className="flex-1 min-w-0 space-y-4">
                    {/* Employment Details */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100 dark:border-gray-700">
                            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">Employment Details</h3>
                                <p className="text-xs text-gray-400">Job role and company information</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-x-8">
                            <div>
                                <InfoRow label="Employee ID" value={
                                    <span className="font-mono text-xs bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded-lg border border-gray-100 dark:border-gray-600">{emp.id}</span>
                                } />
                                <InfoRow label="Department" value={
                                    <span className={`font-semibold ${deptColors[emp.dept] ?? 'text-gray-600'}`}>{emp.dept}</span>
                                } />
                                <InfoRow label="Position" value={emp.position} />
                            </div>
                            <div>
                                <InfoRow label="Employment Type" value={
                                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${typeBadge[emp.type]}`}>{emp.type}</span>
                                } />
                                <InfoRow label="Date Hired" value={emp.joined} />
                                <InfoRow label="Status" value={
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusBadge[emp.status]}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${emp.status === 'Active' ? 'bg-emerald-500' : emp.status === 'On Leave' ? 'bg-amber-500' : 'bg-gray-400'}`} />
                                        {emp.status}
                                    </span>
                                } />
                            </div>
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100 dark:border-gray-700">
                            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">Contact Information</h3>
                                <p className="text-xs text-gray-400">Personal and contact details</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-x-8">
                            <div>
                                <InfoRow label="Full Name" value={emp.name} />
                                <InfoRow label="Email Address" value={emp.email} />
                            </div>
                            <div>
                                <InfoRow label="Phone Number" value={emp.phone} />
                                <InfoRow label="Work Location" value="On-site" />
                            </div>
                        </div>
                    </div>

                    {/* Government IDs placeholder */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100 dark:border-gray-700">
                            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">Government IDs</h3>
                                <p className="text-xs text-gray-400">Required for payroll and compliance</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-x-8">
                            <div>
                                <InfoRow label="SSS Number" value={null} />
                                <InfoRow label="PhilHealth Number" value={null} />
                            </div>
                            <div>
                                <InfoRow label="Pag-IBIG (HDMF) Number" value={null} />
                                <InfoRow label="TIN" value={null} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
