import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

const Field = ({ label, required, hint, error, children }) => (
    <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5">
            {label} {required && <span className="text-red-400 normal-case tracking-normal">*</span>}
        </label>
        {children}
        {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
);

const Input = (props) => (
    <input
        {...props}
        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white dark:bg-gray-700 placeholder-gray-300 dark:placeholder-gray-500 text-gray-800 dark:text-gray-100 transition"
    />
);

const Select = ({ children, ...props }) => (
    <select
        {...props}
        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 transition appearance-none"
    >
        {children}
    </select>
);

const SectionHeader = ({ icon, title, subtitle, color = 'indigo' }) => {
    const colors = {
        indigo: 'bg-indigo-50 text-indigo-600',
        emerald: 'bg-emerald-50 text-emerald-600',
        amber: 'bg-amber-50 text-amber-600',
        purple: 'bg-purple-50 text-purple-600',
    };
    return (
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${colors[color]}`}>
                {icon}
            </div>
            <div>
                <h2 className="text-sm font-bold text-gray-900">{title}</h2>
                {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
            </div>
        </div>
    );
};

export default function Create() {
    const [photoPreview, setPhotoPreview] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '', last_name: '', email: '', phone: '',
        date_of_birth: '', gender: '', address: '', emergency_contact: '',
        employee_id: '', date_hired: '', department: '', position: '',
        employment_type: '', salary: '', manager: '', work_location: 'On-site',
        status: 'Active',
        sss_number: '', philhealth_number: '', pagibig_number: '', tin: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('employees.store'));
    };

    return (
        <AuthenticatedLayout header="Add Employee">
            <Head title="Add Employee" />
            <PageHeader
                title="Add New Employee"
                breadcrumbs={[
                    { label: 'Employees', href: route('employees.index') },
                    { label: 'Add Employee' },
                ]}
            />

            <form onSubmit={submit} className="flex gap-6 items-start">
                {/* ── Main Form ── */}
                <div className="flex-1 min-w-0 space-y-5">

                    {/* Personal Information */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6">
                        <SectionHeader
                            color="indigo"
                            title="Personal Information"
                            subtitle="Basic personal details of the employee"
                            icon={
                                <svg className="w-4.5 h-4.5 w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            }
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <Field label="First Name" required error={errors.first_name}>
                                <Input type="text" placeholder="e.g. Juan" value={data.first_name} onChange={e => setData('first_name', e.target.value)} />
                            </Field>
                            <Field label="Last Name" required error={errors.last_name}>
                                <Input type="text" placeholder="e.g. dela Cruz" value={data.last_name} onChange={e => setData('last_name', e.target.value)} />
                            </Field>
                            <Field label="Email Address" required error={errors.email}>
                                <div className="relative">
                                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <input type="email" placeholder="juan@company.com" value={data.email} onChange={e => setData('email', e.target.value)} className="w-full pl-9 pr-3.5 py-2.5 text-sm border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white dark:bg-gray-700 placeholder-gray-300 dark:placeholder-gray-500 text-gray-800 dark:text-gray-100 transition" />
                                </div>
                            </Field>
                            <Field label="Phone Number" error={errors.phone}>
                                <div className="relative">
                                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <input type="tel" placeholder="+63 9XX XXX XXXX" value={data.phone} onChange={e => setData('phone', e.target.value)} className="w-full pl-9 pr-3.5 py-2.5 text-sm border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white dark:bg-gray-700 placeholder-gray-300 dark:placeholder-gray-500 text-gray-800 dark:text-gray-100 transition" />
                                </div>
                            </Field>
                            <Field label="Date of Birth" error={errors.date_of_birth}>
                                <Input type="date" value={data.date_of_birth} onChange={e => setData('date_of_birth', e.target.value)} />
                            </Field>
                            <Field label="Gender" error={errors.gender}>
                                <div className="relative">
                                    <Select value={data.gender} onChange={e => setData('gender', e.target.value)}>
                                        <option value="">Select gender</option>
                                        <option>Male</option>
                                        <option>Female</option>
                                        <option>Prefer not to say</option>
                                    </Select>
                                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </Field>
                            <Field label="Home Address" error={errors.address}>
                                <Input type="text" placeholder="Street, City, Province" value={data.address} onChange={e => setData('address', e.target.value)} />
                            </Field>
                            <Field label="Emergency Contact" hint="Name and phone number" error={errors.emergency_contact}>
                                <Input type="text" placeholder="e.g. Maria Cruz — 09171234567" value={data.emergency_contact} onChange={e => setData('emergency_contact', e.target.value)} />
                            </Field>
                        </div>
                    </div>

                    {/* Employment Details */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6">
                        <SectionHeader
                            color="emerald"
                            title="Employment Details"
                            subtitle="Job role, department, and compensation"
                            icon={
                                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            }
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <Field label="Employee ID" hint="Auto-generated if left blank" error={errors.employee_id}>
                                <Input type="text" placeholder="e.g. EMP-1249" value={data.employee_id} onChange={e => setData('employee_id', e.target.value)} />
                            </Field>
                            <Field label="Date Hired" required error={errors.date_hired}>
                                <Input type="date" value={data.date_hired} onChange={e => setData('date_hired', e.target.value)} />
                            </Field>
                            <Field label="Department" required error={errors.department}>
                                <div className="relative">
                                    <Select value={data.department} onChange={e => setData('department', e.target.value)}>
                                        <option value="">Select department</option>
                                        <option>Engineering</option>
                                        <option>Finance</option>
                                        <option>HR &amp; Admin</option>
                                        <option>Sales</option>
                                        <option>Operations</option>
                                    </Select>
                                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </Field>
                            <Field label="Position / Job Title" required error={errors.position}>
                                <Input type="text" placeholder="e.g. Software Engineer" value={data.position} onChange={e => setData('position', e.target.value)} />
                            </Field>
                            <Field label="Employment Type" required error={errors.employment_type}>
                                <div className="relative">
                                    <Select value={data.employment_type} onChange={e => setData('employment_type', e.target.value)}>
                                        <option value="">Select type</option>
                                        <option>Regular</option>
                                        <option>Probationary</option>
                                        <option>Contractual</option>
                                        <option>Part-time</option>
                                    </Select>
                                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </Field>
                            <Field label="Monthly Salary" error={errors.salary}>
                                <div className="relative">
                                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">₱</span>
                                    <input type="number" placeholder="35,000" value={data.salary} onChange={e => setData('salary', e.target.value)} className="w-full pl-7 pr-3.5 py-2.5 text-sm border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white dark:bg-gray-700 placeholder-gray-300 dark:placeholder-gray-500 text-gray-800 dark:text-gray-100 transition" />
                                </div>
                            </Field>
                            <Field label="Direct Manager" error={errors.manager}>
                                <div className="relative">
                                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <input type="text" placeholder="Search manager name…" value={data.manager} onChange={e => setData('manager', e.target.value)} className="w-full pl-9 pr-3.5 py-2.5 text-sm border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white dark:bg-gray-700 placeholder-gray-300 dark:placeholder-gray-500 text-gray-800 dark:text-gray-100 transition" />
                                </div>
                            </Field>
                            <Field label="Work Location">
                                <div className="relative">
                                    <Select value={data.work_location} onChange={e => setData('work_location', e.target.value)}>
                                        <option>On-site</option>
                                        <option>Remote</option>
                                        <option>Hybrid</option>
                                    </Select>
                                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </Field>
                        </div>
                    </div>

                    {/* Government IDs */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6">
                        <SectionHeader
                            color="amber"
                            title="Government IDs"
                            subtitle="Required for payroll and compliance"
                            icon={
                                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                                </svg>
                            }
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <Field label="SSS Number" error={errors.sss_number}>
                                <Input type="text" placeholder="XX-XXXXXXX-X" value={data.sss_number} onChange={e => setData('sss_number', e.target.value)} />
                            </Field>
                            <Field label="PhilHealth Number" error={errors.philhealth_number}>
                                <Input type="text" placeholder="XXXX-XXXXXXX-X" value={data.philhealth_number} onChange={e => setData('philhealth_number', e.target.value)} />
                            </Field>
                            <Field label="Pag-IBIG (HDMF) Number" error={errors.pagibig_number}>
                                <Input type="text" placeholder="XXXX-XXXX-XXXX" value={data.pagibig_number} onChange={e => setData('pagibig_number', e.target.value)} />
                            </Field>
                            <Field label="TIN" error={errors.tin}>
                                <Input type="text" placeholder="XXX-XXX-XXX-XXX" value={data.tin} onChange={e => setData('tin', e.target.value)} />
                            </Field>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-1 pb-6">
                        <p className="text-xs text-gray-400"><span className="text-red-400">*</span> Required fields</p>
                        <div className="flex items-center gap-3">
                            <Link
                                href={route('employees.index')}
                                className="px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-70 disabled:cursor-not-allowed transition-colors shadow-sm"
                            >
                                {processing ? (
                                    <>
                                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Saving…
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Save Employee
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* ── Right Sidebar ── */}
                <div className="w-64 flex-shrink-0 space-y-4 sticky top-6">
                    {/* Photo Upload */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-5">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Profile Photo</p>
                        <div className="flex flex-col items-center">
                            <div className="w-24 h-24 rounded-2xl bg-indigo-100 flex items-center justify-center mb-4 overflow-hidden border-2 border-dashed border-indigo-200">
                                {photoPreview ? (
                                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <svg className="w-10 h-10 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                )}
                            </div>
                            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                Upload Photo
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={e => {
                                        const file = e.target.files[0];
                                        if (file) setPhotoPreview(URL.createObjectURL(file));
                                    }}
                                />
                            </label>
                            <p className="text-[10px] text-gray-400 mt-2 text-center">JPG, PNG up to 2MB.<br />Recommended 400×400px.</p>
                        </div>
                    </div>

                    {/* Status */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-5">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Employment Status</p>
                        <div className="space-y-2">
                            {['Active', 'On Probation', 'On Leave', 'Inactive'].map(status => (
                                <label key={status} className="flex items-center gap-2.5 cursor-pointer group">
                                    <input
                                        type="radio"
                                        name="status"
                                        value={status}
                                        checked={data.status === status}
                                        onChange={() => setData('status', status)}
                                        className="accent-indigo-600"
                                    />
                                    <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 transition-colors">{status}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Tips */}
                    <div className="bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl border border-indigo-100 dark:border-indigo-800 p-4">
                        <div className="flex items-center gap-2 mb-2">
                            <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <p className="text-xs font-bold text-indigo-700">Quick Tips</p>
                        </div>
                        <ul className="space-y-1.5 text-xs text-indigo-600">
                            <li className="flex items-start gap-1.5"><span className="mt-0.5 flex-shrink-0">•</span>Employee ID is auto-generated if left blank.</li>
                            <li className="flex items-start gap-1.5"><span className="mt-0.5 flex-shrink-0">•</span>Government IDs can be filled in later.</li>
                            <li className="flex items-start gap-1.5"><span className="mt-0.5 flex-shrink-0">•</span>An onboarding email will be sent automatically.</li>
                        </ul>
                    </div>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
