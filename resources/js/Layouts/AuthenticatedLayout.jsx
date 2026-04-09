import { Link, usePage, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

const navItems = [
    {
        label: 'Dashboard',
        routeName: 'dashboard',
        icon: (
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
    },
    {
        label: 'Employees',
        routeName: 'employees.index',
        icon: (
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        children: [
            { label: 'Employee List', routeName: 'employees.index' },
            { label: 'Add Employee', routeName: 'employees.create' },
            { label: 'Departments', routeName: 'employees.departments' },
        ],
    },
    {
        label: 'Attendance',
        routeName: 'attendance.index',
        icon: (
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
        children: [
            { label: 'Attendance Log', routeName: 'attendance.index' },
            { label: 'Overtime', routeName: 'attendance.overtime' },
            { label: 'Work Shifts', routeName: 'attendance.shifts' },
        ],
    },
    {
        label: 'Payroll',
        routeName: 'payroll.index',
        icon: (
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        children: [
            { label: 'Payroll Runs', routeName: 'payroll.index' },
            { label: 'Pay Slips', routeName: 'payroll.payslips' },
            { label: 'Deductions', routeName: 'payroll.deductions' },
        ],
    },
    {
        label: 'Leave',
        routeName: 'leave.index',
        icon: (
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        ),
        children: [
            { label: 'Leave Requests', routeName: 'leave.index' },
            { label: 'Leave Types', routeName: 'leave.types' },
            { label: 'Leave Balance', routeName: 'leave.balance' },
        ],
    },
    {
        label: 'Performance',
        routeName: 'performance.index',
        icon: (
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
        children: [
            { label: 'Reviews', routeName: 'performance.index' },
            { label: 'Goals', routeName: 'performance.goals' },
            { label: 'KPIs', routeName: 'performance.kpi' },
        ],
    },
    {
        label: 'Training',
        routeName: 'training.index',
        icon: (
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
        children: [
            { label: 'Programs', routeName: 'training.index' },
            { label: 'Enrollments', routeName: 'training.enrollments' },
            { label: 'Certificates', routeName: 'training.certificates' },
        ],
    },
    {
        label: 'Reports',
        routeName: 'reports.index',
        icon: (
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        children: [
            { label: 'Overview', routeName: 'reports.index' },
            { label: 'Attendance Report', routeName: 'reports.attendance' },
            { label: 'Payroll Report', routeName: 'reports.payroll' },
        ],
    },
];

function NavItem({ item, collapsed }) {
    const currentRoute = usePage().url;
    const hasChildren = item.children && item.children.length > 0;

    const isChildActive = hasChildren && item.children.some(c => route().current(c.routeName));
    const isSelfActive = !hasChildren && route().current(item.routeName);
    const isActive = isSelfActive || isChildActive;

    const [open, setOpen] = useState(isActive);

    useEffect(() => {
        if (isChildActive) setOpen(true);
    }, [currentRoute]);

    if (!hasChildren) {
        return (
            <li>
                <Link
                    href={route(item.routeName)}
                    title={collapsed ? item.label : undefined}
                    className={`relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors duration-150 group
                        ${isActive
                            ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 font-medium'
                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }
                        ${collapsed ? 'justify-center' : ''}
                    `}
                >
                    {isActive && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-indigo-500 rounded-full" />
                    )}
                    <span className={`flex-shrink-0 ${isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`}>
                        {item.icon}
                    </span>
                    {!collapsed && <span className="truncate">{item.label}</span>}
                    {collapsed && (
                        <span className="absolute left-full ml-3 px-2.5 py-1.5 bg-gray-800 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-lg transition-opacity">
                            {item.label}
                        </span>
                    )}
                </Link>
            </li>
        );
    }

    return (
        <li>
            <button
                onClick={() => !collapsed && setOpen(o => !o)}
                title={collapsed ? item.label : undefined}
                className={`relative w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors duration-150 group
                    ${isActive
                        ? 'text-indigo-600 font-medium'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }
                    ${collapsed ? 'justify-center' : ''}
                `}
            >
                {isActive && !collapsed && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-indigo-500 rounded-full" />
                )}
                <span className={`flex-shrink-0 ${isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`}>
                    {item.icon}
                </span>
                {!collapsed && (
                    <>
                        <span className="flex-1 text-left truncate">{item.label}</span>
                        <svg
                            className={`w-3.5 h-3.5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </>
                )}
                {collapsed && (
                    <span className="absolute left-full ml-3 px-2.5 py-1.5 bg-gray-800 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-lg transition-opacity">
                        {item.label}
                    </span>
                )}
            </button>

            {/* Sub-items */}
            {!collapsed && open && (
                <ul className="mt-0.5 ml-4 pl-3 border-l border-gray-100 dark:border-gray-700 space-y-0.5">
                    {item.children.map(child => {
                        const childActive = route().current(child.routeName);
                        return (
                            <li key={child.label}>
                                <Link
                                    href={route(child.routeName)}
                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors
                                        ${childActive
                                            ? 'text-indigo-600 font-medium bg-indigo-50 dark:bg-indigo-900/30'
                                            : 'text-gray-400 dark:text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'
                                        }
                                    `}
                                >
                                    <span className={`w-1 h-1 rounded-full flex-shrink-0 ${childActive ? 'bg-indigo-500' : 'bg-gray-300'}`} />
                                    {child.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </li>
    );
}

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const currentUrl = usePage().url;

    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

    useEffect(() => {
        if (dark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [dark]);

    useEffect(() => { setMobileOpen(false); }, [currentUrl]);

    const logout = (e) => {
        e.preventDefault();
        router.post(route('logout'));
    };

    const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

    const SidebarInner = () => (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className={`h-16 flex items-center flex-shrink-0 px-4 border-b border-gray-100 dark:border-gray-700 ${collapsed ? 'justify-center' : 'gap-2.5'}`}>
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                </div>
                {!collapsed && (
                    <span className="font-bold text-[15px] text-gray-900 dark:text-gray-100 whitespace-nowrap">
                        Central <span className="text-indigo-600">HRIS</span>
                    </span>
                )}
            </div>

            {/* Nav */}
            <nav className="flex-1 overflow-y-auto px-3 py-4">
                {!collapsed && (
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-600 px-3 mb-2">
                        Main Menu
                    </p>
                )}
                <ul className="space-y-0.5">
                    {navItems.map(item => (
                        <NavItem key={item.label} item={item} collapsed={collapsed} />
                    ))}
                </ul>
            </nav>

            {/* Divider */}
            <div className="mx-3 border-t border-gray-100 dark:border-gray-700" />

            {/* Settings */}
            <div className="px-3 py-3">
                <Link
                    href={route('profile.edit')}
                    title={collapsed ? 'Settings' : undefined}
                    className={`relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group ${collapsed ? 'justify-center' : ''}`}
                >
                    <span className="flex-shrink-0 text-gray-400 group-hover:text-gray-600">
                        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </span>
                    {!collapsed && <span>Settings</span>}
                    {collapsed && (
                        <span className="absolute left-full ml-3 px-2.5 py-1.5 bg-gray-800 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-lg transition-opacity">
                            Settings
                        </span>
                    )}
                </Link>
            </div>

            {/* User row */}
            <div className={`mx-3 mb-3 px-3 py-2.5 rounded-lg flex items-center gap-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 ${collapsed ? 'justify-center' : ''}`}>
                <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
                    {initials}
                </div>
                {!collapsed && (
                    <div className="flex-1 min-w-0">
                        <p className="text-gray-800 dark:text-gray-200 text-xs font-semibold truncate leading-tight">{user.name}</p>
                        <p className="text-gray-400 dark:text-gray-500 text-[10px] truncate leading-tight">{user.email}</p>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">

            {/* Mobile overlay */}
            {mobileOpen && (
                <div className="fixed inset-0 bg-black/30 z-20 lg:hidden" onClick={() => setMobileOpen(false)} />
            )}

            {/* Desktop sidebar */}
            <aside className={`hidden lg:flex flex-col bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700 flex-shrink-0 transition-all duration-300 ease-in-out ${collapsed ? 'w-[64px]' : 'w-60'}`}>
                <SidebarInner />
            </aside>

            {/* Mobile drawer */}
            <aside className={`fixed inset-y-0 left-0 z-30 flex flex-col w-60 bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700 lg:hidden transition-transform duration-300 ease-in-out ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <SidebarInner />
            </aside>

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

                {/* Topbar */}
                <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 flex items-center px-4 pr-6 gap-3 flex-shrink-0 shadow-sm">
                    <button
                        onClick={() => setCollapsed(c => !c)}
                        className="hidden lg:flex w-8 h-8 items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <button
                        onClick={() => setMobileOpen(o => !o)}
                        className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>

                    <div className="flex-1 min-w-0">
                        {header && <h1 className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">{header}</h1>}
                    </div>

                    <div className="flex items-center gap-1 flex-shrink-0">
                        {/* Dark mode toggle */}
                        <button
                            onClick={() => setDark(d => !d)}
                            className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:text-gray-200 transition-colors"
                            title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                        >
                            {dark ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            )}
                        </button>

                        {/* Notification bell */}
                        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:text-gray-200 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full" />
                        </button>

                        <div className="relative ml-1">
                            <button
                                onClick={() => setUserMenuOpen(o => !o)}
                                className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[11px] font-bold">
                                    {initials}
                                </div>
                                <div className="hidden sm:block text-left leading-tight">
                                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{user.name}</p>
                                    <p className="text-[11px] text-gray-400 dark:text-gray-500">Super Admin</p>
                                </div>
                                <svg className="w-3.5 h-3.5 text-gray-400 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {userMenuOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                                    <div className="absolute right-0 top-full mt-1.5 w-48 bg-white dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-xl shadow-lg z-20 overflow-hidden py-1">
                                        <div className="px-3 py-2 border-b border-gray-50 dark:border-gray-600 mb-1">
                                            <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">{user.name}</p>
                                            <p className="text-[11px] text-gray-400 dark:text-gray-500 truncate">{user.email}</p>
                                        </div>
                                        <Link
                                            href={route('profile.edit')}
                                            className="flex items-center gap-2 mx-1 px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                                            onClick={() => setUserMenuOpen(false)}
                                        >
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                            My Profile
                                        </Link>
                                        <button
                                            onClick={logout}
                                            className="flex items-center gap-2 mx-1 px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                            style={{ width: 'calc(100% - 8px)' }}
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                            </svg>
                                            Sign Out
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-6 dark:bg-gray-900">
                    {children}
                </main>
            </div>
        </div>
    );
}
