import React, { useState, useEffect } from "react";
import { Wallet, ShoppingCart, Package, Users, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

interface statsProps {
    totalRevenu: number;
    totalProducts: number;
}
interface SellsProps {
    idSell: number;
    commandeId: number;
    nomProduit: string;
    quantite: number;
    prixVente: number;
    dateVente: string;
}

const DashboardHome: React.FC = () => {
    const [stats, setStats] = useState<statsProps | null>(null);
    const [sells, setSells] = useState<SellsProps[]>([]);
    const [error, setError] = useState<string>("");
    const { user } = useAuth();

    useEffect(() => {
        if (!user?.userId) return;
        const getStats = async () => {
            setError("");
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL_USERS}/stats/${user.userId}`, {
                    method: "GET",
                });
                const data = await response.json();
                setStats(data);
                setSells(data.sells || []);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Network error. Please try again.");
            }
        };
        getStats();
    }, [user]);

    return (
        <>
            <header className="pb-4 border-b border-gray-200/70 flex items-center justify-between gap-4">
                <h1 className="text-lg font-bold text-gray-900 shrink-0">Home</h1>
            </header>

            <div className="pt-2">
                <div className="min-h-screen bg-gray-50 p-5 lg:p-7">
                    {error && (
                        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                            {error}
                        </p>
                    )}

                    <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <p className="text-xs font-medium text-slate-500">Total Revenue</p>
                                <div className="rounded-md p-2 bg-blue-50 text-blue-600">
                                    <Wallet size={16} />
                                </div>
                            </div>
                            <h2 className="mt-2 text-xl font-bold text-slate-800">{stats?.totalRevenu ?? 0} MAD</h2>
                        </div>

                        <div className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <p className="text-xs font-medium text-slate-500">Total Sales</p>
                                <div className="rounded-md p-2 bg-purple-50 text-purple-600">
                                    <ShoppingCart size={16} />
                                </div>
                            </div>
                            <h2 className="mt-2 text-xl font-bold text-slate-800">{sells.length}</h2>
                        </div>

                        <div className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <p className="text-xs font-medium text-slate-500">Total Products</p>
                                <div className="rounded-md p-2 bg-orange-50 text-orange-600">
                                    <Package size={16} />
                                </div>
                            </div>
                            <h2 className="mt-2 text-xl font-bold text-slate-800">{stats?.totalProducts ?? 0}</h2>
                        </div>

                        <div className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <p className="text-xs font-medium text-slate-500">Customers</p>
                                <div className="rounded-md p-2 bg-emerald-50 text-emerald-600">
                                    <Users size={16} />
                                </div>
                            </div>
                            <h2 className="mt-2 text-xl font-bold text-slate-800">54</h2>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-800">Recent Sales</h3>
                                <p className="mt-1 text-xs text-slate-400">Your latest transactions</p>
                            </div>
                            <Link
                                to="/dashboardv/sells"
                                className="flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                            >
                                View all
                                <ArrowRight size={14} />
                            </Link>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50">
                                    <tr className="text-xs text-slate-500">
                                        <th className="px-4 py-2.5 font-medium whitespace-nowrap">Sale</th>
                                        <th className="px-4 py-2.5 font-medium whitespace-nowrap">Order</th>
                                        <th className="px-4 py-2.5 font-medium whitespace-nowrap">Product</th>
                                        <th className="px-4 py-2.5 font-medium whitespace-nowrap">Qty</th>
                                        <th className="px-4 py-2.5 font-medium whitespace-nowrap">Price</th>
                                        <th className="px-4 py-2.5 font-medium whitespace-nowrap">Total</th>
                                        <th className="px-4 py-2.5 font-medium whitespace-nowrap">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sells.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="px-4 py-8 text-center text-xs text-gray-400">
                                                No sales available
                                            </td>
                                        </tr>
                                    ) : (
                                        sells.map((s) => (
                                            <tr
                                                key={s.idSell}
                                                className="border-b border-gray-100 bg-white hover:bg-gray-50 last:border-0"
                                            >
                                                <td className="px-4 py-2.5 text-xs text-slate-700 truncate">{s.idSell}</td>
                                                <td className="px-4 py-2.5 text-xs text-slate-700 truncate">{s.commandeId}</td>
                                                <td
                                                    className="px-4 py-2.5 text-xs text-slate-700 truncate max-w-[180px]"
                                                    title={s.nomProduit}
                                                >
                                                    {s.nomProduit}
                                                </td>
                                                <td className="px-4 py-2.5 text-xs text-slate-700">{s.quantite}</td>
                                                <td className="px-4 py-2.5 text-xs text-slate-700 truncate">
                                                    {Number(s.prixVente).toFixed(2)} DH
                                                </td>
                                                <td className="px-4 py-2.5 text-xs font-semibold text-slate-800 truncate">
                                                    {Number(s.quantite * s.prixVente).toFixed(2)} DH
                                                </td>
                                                <td className="px-4 py-2.5 text-xs text-slate-700 truncate whitespace-nowrap">
                                                    {new Date(s.dateVente).toLocaleDateString("fr-FR")}
                                                </td>
                                            </tr>
                                        ))
                                    )}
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