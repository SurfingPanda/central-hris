import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import { Head } from '@inertiajs/react';

const balances = [
    { name: 'Juan dela Cruz', avatar: 'JD', dept: 'Engineering', vl: { total: 15, used: 3, remaining: 12 }, sl: { total: 15, used: 2, remaining: 13 } },
    { name: 'Rosa Mendoza', avatar: 'RM', dept: 'HR & Admin', vl: { total: 15, used: 8, remaining: 7 }, sl: { total: 15, used: 5, remaining: 10 } },
    { name: 'Mark Villanueva', avatar: 'MV', dept: 'Finance', vl: { total: 15, used: 0, remaining: 15 }, sl: { total: 15, used: 1, remaining: 14 } },
    { name: 'Ana Lim', avatar: 'AL', dept: 'Sales', vl: { total: 15, used: 12, remaining: 3 }, sl: { total: 15, used: 8, remaining: 7 } },
    { name: 'Carlo Reyes', avatar: 'CR', dept: 'Operations', vl: { total: 15, used: 5, remaining: 10 }, sl: { total: 15, used: 3, remaining: 12 } },
];

const BalanceBar = ({ used, total }) => {
    const pct = Math.round((used / total) * 100);
    const color = pct >= 80 ? 'bg-red-400' : pct >= 50 ? 'bg-amber-400' : 'bg-indigo-500';
    return (
        <div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
            </div>
            <p className="text-[10px] text-gray-400 mt-0.5">{used}/{total} used</p>
        </div>
    );
};

export default function Balance() {
    return (
        <AuthenticatedLayout header="Leave Balance">
            <Head title="Leave Balance" />
            <PageHeader title="Leave Balance" breadcrumbs={[{ label: 'Leave', href: route('leave.index') }, { label: 'Leave Balance' }]} />
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Department</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Vacation Leave</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Sick Leave</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {balances.map(b => (
                            <tr key={b.name} className="hover:bg-gray-50 transition-colors">
                                <td className="px-5 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">{b.avatar}</div>
                                        <div>
                                            <p className="font-medium text-gray-900">{b.name}</p>
                                            <p className="text-xs text-indigo-600 font-semibold">{b.vl.remaining} VL · {b.sl.remaining} SL remaining</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-5 py-3.5 text-gray-500 hidden md:table-cell">{b.dept}</td>
                                <td className="px-5 py-3.5 w-48"><BalanceBar used={b.vl.used} total={b.vl.total} /></td>
                                <td className="px-5 py-3.5 w-48"><BalanceBar used={b.sl.used} total={b.sl.total} /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
