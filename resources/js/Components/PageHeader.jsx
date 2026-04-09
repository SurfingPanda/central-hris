import { Link } from '@inertiajs/react';

export default function PageHeader({ title, breadcrumbs = [], action }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
                <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 mb-1">
                    <Link href={route('dashboard')} className="hover:text-indigo-600 transition-colors">Home</Link>
                    {breadcrumbs.map((b, i) => (
                        <span key={i} className="flex items-center gap-1.5">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            {b.href
                                ? <Link href={b.href} className="hover:text-indigo-600 transition-colors">{b.label}</Link>
                                : <span className="text-gray-600 dark:text-gray-400 font-medium">{b.label}</span>
                            }
                        </span>
                    ))}
                </div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">{title}</h1>
            </div>
            {action && <div className="flex-shrink-0">{action}</div>}
        </div>
    );
}
