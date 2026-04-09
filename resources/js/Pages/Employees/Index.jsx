import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

const statusBadge = {
    Active:   'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
    'On Leave': 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
    Inactive: 'bg-gray-100 text-gray-500 ring-1 ring-gray-200',
};

const typeBadge = {
    Regular:      'bg-indigo-50 text-indigo-600',
    Probationary: 'bg-blue-50 text-blue-600',
    Contractual:  'bg-orange-50 text-orange-600',
    'Part-time':  'bg-purple-50 text-purple-600',
};

const deptColors = {
    Engineering: 'text-indigo-600',
    'HR & Admin': 'text-pink-600',
    Finance:      'text-amber-600',
    Sales:        'text-emerald-600',
    Operations:   'text-blue-600',
};

export default function Index({ employees: initialEmployees = [] }) {
    const [search, setSearch] = useState('');
    const [deptFilter, setDeptFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [employees, setEmployees] = useState(initialEmployees);
    const [confirmDeactivate, setConfirmDeactivate] = useState(null);

    const filtered = employees.filter(e =>
        (!search || e.name.toLowerCase().includes(search.toLowerCase()) || e.email.toLowerCase().includes(search.toLowerCase()) || e.id.includes(search)) &&
        (!deptFilter || e.dept === deptFilter) &&
        (!statusFilter || e.status === statusFilter)
    );

    const handleDeactivate = (emp) => {
        setEmployees(prev =>
            prev.map(e => e.id === emp.id ? { ...e, status: e.status === 'Inactive' ? 'Active' : 'Inactive' } : e)
        );
        setConfirmDeactivate(null);
    };

    return (
        <AuthenticatedLayout header="Employees">
            <Head title="Employee List" />

            <PageHeader
                title="Employee List"
                breadcrumbs={[{ label: 'Employees' }]}
                action={
                    <Link
                        href={route('employees.create')}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Employee
                    </Link>
                }
            />

            {/* Summary chips */}
            <div className="flex flex-wrap gap-3 mb-5">
                {[
                    { label: 'Total',    value: employees.length,                              color: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300' },
                    { label: 'Active',   value: employees.filter(e => e.status === 'Active').length,   color: 'bg-emerald-50 border border-emerald-200 text-emerald-700' },
                    { label: 'On Leave', value: employees.filter(e => e.status === 'On Leave').length, color: 'bg-amber-50 border border-amber-200 text-amber-700' },
                    { label: 'Inactive', value: employees.filter(e => e.status === 'Inactive').length, color: 'bg-gray-100 border border-gray-200 text-gray-500' },
                ].map(c => (
                    <div key={c.label} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold shadow-sm ${c.color}`}>
                        <span className="text-lg font-extrabold">{c.value}</span>
                        <span className="font-medium opacity-80">{c.label}</span>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <div className="relative flex-1">
                    <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search by name, email or employee ID…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                    />
                </div>
                <select
                    value={deptFilter}
                    onChange={e => setDeptFilter(e.target.value)}
                    className="px-3.5 py-2.5 text-sm border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-200"
                >
                    <option value="">All Departments</option>
                    {['Engineering','Finance','HR & Admin','Sales','Operations'].map(d => <option key={d}>{d}</option>)}
                </select>
                <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="px-3.5 py-2.5 text-sm border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-200"
                >
                    <option value="">All Status</option>
                    <option>Active</option>
                    <option>On Leave</option>
                    <option>Inactive</option>
                </select>
                <button className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-gray-200 dark:border-gray-600 text-sm font-medium text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors bg-white dark:bg-gray-800">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    </svg>
                    Export
                </button>
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm min-w-[900px]">
                        <thead>
                            <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50/80 dark:bg-gray-700/50">
                                <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-64">Employee</th>
                                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Emp. ID</th>
                                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Department</th>
                                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Position</th>
                                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date Hired</th>
                                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="px-4 py-3.5 w-10" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
                            {filtered.map(emp => (
                                <tr key={emp.id} className="hover:bg-indigo-50/30 dark:hover:bg-indigo-900/20 transition-colors">
                                    {/* Employee */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-9 h-9 rounded-xl ${emp.avatarColor} text-xs font-bold flex items-center justify-center flex-shrink-0`}>
                                                {emp.avatar}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-semibold text-gray-900 dark:text-gray-100 truncate">{emp.name}</p>
                                                <p className="text-xs text-gray-400 truncate">{emp.email}</p>
                                                <p className="text-xs text-gray-400">{emp.phone}</p>
                                            </div>
                                        </div>
                                    </td>
                                    {/* Emp ID */}
                                    <td className="px-4 py-4">
                                        <span className="font-mono text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded-lg border border-gray-100 dark:border-gray-600">
                                            {emp.id}
                                        </span>
                                    </td>
                                    {/* Department */}
                                    <td className="px-4 py-4">
                                        <span className={`font-medium text-sm ${deptColors[emp.dept] ?? 'text-gray-600'}`}>
                                            {emp.dept}
                                        </span>
                                    </td>
                                    {/* Position */}
                                    <td className="px-4 py-4 text-gray-600 text-sm">{emp.position}</td>
                                    {/* Type */}
                                    <td className="px-4 py-4">
                                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${typeBadge[emp.type]}`}>
                                            {emp.type}
                                        </span>
                                    </td>
                                    {/* Date Hired */}
                                    <td className="px-4 py-4 text-gray-500 text-sm whitespace-nowrap">{emp.joined}</td>
                                    {/* Status */}
                                    <td className="px-4 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusBadge[emp.status]}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${emp.status === 'Active' ? 'bg-emerald-500' : emp.status === 'On Leave' ? 'bg-amber-500' : 'bg-gray-400'}`} />
                                            {emp.status}
                                        </span>
                                    </td>
                                    {/* Actions */}
                                    <td className="px-4 py-4 text-right">
                                        <div className="flex items-center justify-end gap-1.5">
                                            <button
                                                onClick={() => router.visit(route('employees.show', emp.id))}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-900/50 transition-colors"
                                                title="View"
                                            >
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                                View
                                            </button>
                                            <button
                                                onClick={() => router.visit(route('employees.edit', emp.id))}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 transition-colors"
                                                title="Edit"
                                            >
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => setConfirmDeactivate(emp)}
                                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                                                    emp.status === 'Inactive'
                                                        ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 dark:hover:bg-emerald-900/50'
                                                        : 'text-red-500 bg-red-50 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50'
                                                }`}
                                                title={emp.status === 'Inactive' ? 'Activate' : 'Deactivate'}
                                            >
                                                {emp.status === 'Inactive' ? (
                                                    <>
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                        Activate
                                                    </>
                                                ) : (
                                                    <>
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                                                        Deactivate
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="px-5 py-16 text-center">
                                        <div className="flex flex-col items-center gap-2 text-gray-400">
                                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                            <p className="font-medium text-gray-500">No employees found</p>
                                            <p className="text-sm">Try adjusting your search or filters.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="px-5 py-3.5 border-t border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-gray-400">
                    <div className="flex items-center gap-2">
                        <span>Showing</span>
                        <select className="px-2 py-1 border border-gray-200 rounded-lg text-gray-600 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500">
                            <option>10</option><option>25</option><option>50</option>
                        </select>
                        <span>of <strong className="text-gray-700">{employees.length}</strong> employees</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <button className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 transition-colors">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        {[1, 2, 3].map(p => (
                            <button key={p} className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${p === 1 ? 'bg-indigo-600 text-white' : 'hover:bg-gray-100 text-gray-600'}`}>{p}</button>
                        ))}
                        <span className="px-1 text-gray-300">…</span>
                        <button className="w-7 h-7 rounded-lg text-xs font-medium hover:bg-gray-100 text-gray-600 transition-colors">156</button>
                        <button className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 transition-colors">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Deactivate / Activate Confirmation Modal */}
            {confirmDeactivate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${confirmDeactivate.status === 'Inactive' ? 'bg-emerald-50' : 'bg-red-50'}`}>
                            {confirmDeactivate.status === 'Inactive' ? (
                                <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            ) : (
                                <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                            )}
                        </div>
                        <h3 className="text-base font-bold text-gray-900 dark:text-gray-100 text-center mb-1">
                            {confirmDeactivate.status === 'Inactive' ? 'Activate Employee?' : 'Deactivate Employee?'}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">
                            {confirmDeactivate.status === 'Inactive'
                                ? <>Set <strong>{confirmDeactivate.name}</strong> back to Active?</>
                                : <>Are you sure you want to deactivate <strong>{confirmDeactivate.name}</strong>?</>
                            }
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setConfirmDeactivate(null)}
                                className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleDeactivate(confirmDeactivate)}
                                className={`flex-1 px-4 py-2.5 text-sm font-semibold text-white rounded-xl transition-colors ${confirmDeactivate.status === 'Inactive' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-500 hover:bg-red-600'}`}
                            >
                                {confirmDeactivate.status === 'Inactive' ? 'Yes, Activate' : 'Yes, Deactivate'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
