import React from "react";
import { Wallet, ShoppingCart, Package, Users, TrendingUp, TrendingDown, ArrowRight, } from "lucide-react";
const DashboardHome: React.FC = () => {
    const stats = [
        {
            title: "Total Revenue",
            value: "45,850 MAD",
            percentage: "+12.5%",
            positive: true,
            icon: Wallet,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Total Sales",
            value: "128",
            percentage: "+8.2%",
            positive: true,
            icon: ShoppingCart,
            color: "bg-purple-50 text-purple-600",
        },
        {
            title: "Total Products",
            value: "86",
            percentage: "+4.3%",
            positive: true,
            icon: Package,
            color: "bg-orange-50 text-orange-600",
        },
        {
            title: "Customers",
            value: "54",
            percentage: "-2.4%",
            positive: false,
            icon: Users,
            color: "bg-emerald-50 text-emerald-600",
        },
    ];

    const sales = [
        {
            id: "#ORD-001",
            customer: "Ahmed Benali",
            product: "Laptop Lenovo",
            date: "Dec 25, 2026",
            amount: "3,500 MAD",
            status: "Completed",
        },
        {
            id: "#ORD-002",
            customer: "Sara Amrani",
            product: "Redmi 13C",
            date: "Dec 25, 2026",
            amount: "1,300 MAD",
            status: "Pending",
        },
        {
            id: "#ORD-003",
            customer: "Youssef Karim",
            product: "HP EliteBook",
            date: "Dec 24, 2026",
            amount: "6,500 MAD",
            status: "Completed",
        },
        {
            id: "#ORD-004",
            customer: "Imane Alaoui",
            product: "Wireless Mouse",
            date: "Dec 24, 2026",
            amount: "150 MAD",
            status: "Completed",
        },
    ];
    return (
        <>
            <header className="pb-4 border-b border-gray-200/70 flex items-center justify-between gap-4">
                <h1 className="text-lg font-bold text-gray-900 shrink-0">Home</h1>
            </header>
            <div className="pt-2">
                <div className="min-h-screen bg-gray-50 p-5 lg:p-7">
                    <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {stats.map((stat) => {
                            const Icon = stat.icon;
                            return (
                                <div
                                    key={stat.title}
                                    className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm"
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-medium text-slate-500">
                                            {stat.title}
                                        </p>

                                        <div className={`rounded-md p-2 ${stat.color}`}>
                                            <Icon size={16} />
                                        </div>
                                    </div>

                                    <h2 className="mt-2 text-xl font-bold text-slate-800">
                                        {stat.value}
                                    </h2>

                                    <div className="mt-1.5 flex items-center gap-1">
                                        {stat.positive ? (
                                            <TrendingUp
                                                size={12}
                                                className="text-emerald-600"
                                            />
                                        ) : (
                                            <TrendingDown
                                                size={12}
                                                className="text-red-500"
                                            />
                                        )}

                                        <span
                                            className={`text-[11px] font-semibold ${stat.positive
                                                ? "text-emerald-600"
                                                : "text-red-500"
                                                }`}
                                        >
                                            {stat.percentage}
                                        </span>

                                        <span className="text-[11px] text-slate-400">
                                            vs last month
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-800">
                                    Recent Sales
                                </h3>
                                <p className="mt-1 text-xs text-slate-400">
                                    Your latest transactions
                                </p>
                            </div>

                            <button className="flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700">
                                View all
                                <ArrowRight size={14} />
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50">
                                    <tr className="text-xs text-slate-500">
                                        <th className="px-4 py-2.5 font-medium">Order ID</th>
                                        <th className="px-4 py-2.5 font-medium">Customer</th>
                                        <th className="px-4 py-2.5 font-medium">Product</th>
                                        <th className="px-4 py-2.5 font-medium">Date</th>
                                        <th className="px-4 py-2.5 font-medium">Amount</th>
                                        <th className="px-4 py-2.5 font-medium">Status</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {sales.map((sale) => (
                                        <tr
                                            key={sale.id}
                                            className="text-xs hover:bg-slate-50/70"
                                        >
                                            <td className="whitespace-nowrap px-4 py-3 font-medium text-blue-600">
                                                {sale.id}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-700">
                                                {sale.customer}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                                                {sale.product}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 text-slate-400">
                                                {sale.date}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700">
                                                {sale.amount}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3">
                                                <span
                                                    className={`rounded-full px-2 py-1 text-[10px] font-medium ${sale.status === "Completed"
                                                        ? "bg-emerald-50 text-emerald-600"
                                                        : "bg-orange-50 text-orange-600"
                                                        }`}
                                                >
                                                    {sale.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
};

export default DashboardHome;