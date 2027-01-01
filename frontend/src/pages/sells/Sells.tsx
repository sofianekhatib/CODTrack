import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

interface SellsProps {
    idSell: number;
    commandeId: number;
    nomProduit: string;
    quantite: number;
    prixVente: number;
    dateVente: string;
}

const Sells: React.FC = () => {
    const { user } = useAuth();
    const [sells, setSells] = useState<SellsProps[]>([]);
    const [error, setError] = useState<string>("");
    const [search , setSearch] = useState<string>("");

    useEffect(() => {
        const getSells = async () => {
            setError("");
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL_SELLS}/${user?.userId}`, {
                    method: "GET",
                    credentials: "include",
                });
                const data = await response.json();
                if (!response.ok) {
                    setError(data.message || "Could not fetch");
                    return;
                }
                setSells(data.sells || []);
            } catch (error) {
                setError(error instanceof Error ? error.message : "Network error. Please try again.");
            }
        };
        getSells();
    }, []);
    const filteredSells = sells.filter(s => (
        s.nomProduit.toLocaleLowerCase().includes(search.toLocaleLowerCase())
    ))
    return (
        <>
            <header className="pb-3 border-b border-gray-200/70 flex items-center justify-between gap-3">
                <h1 className="text-base font-bold text-gray-900">Sells</h1>

                <div className="flex items-center gap-3">
                    <input
                        onChange={(e)=>setSearch(e.target.value)}
                        type="search"
                        placeholder="Search..."
                        className="w-44 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-[11px] outline-none focus:ring-2 focus:ring-blue-100"
                    />

                    <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                        {sells.length || 0} sells
                    </span>
                </div>
            </header>

            <div className="pt-6">
                {error && (
                    <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-md p-2">
                        {error}
                    </p>
                )}

                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[640px] text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200">
                                    <th className="px-4 py-2.5 text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                                        Sale
                                    </th>
                                    <th className="px-4 py-2.5 text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                                        Order
                                    </th>
                                    <th className="px-4 py-2.5 text-[10px] font-semibold text-gray-500 uppercase tracking-wide">
                                        Product
                                    </th>
                                    <th className="px-4 py-2.5 text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                                        Qty
                                    </th>
                                    <th className="px-4 py-2.5 text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                                        Price
                                    </th>
                                    <th className="px-4 py-2.5 text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                                        Total
                                    </th>
                                    <th className="px-4 py-2.5 text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                                        Date
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {sells.length === 0 || filteredSells.length === 0? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-4 py-8 text-center text-xs text-gray-400"
                                        >
                                            No sales available
                                        </td>
                                    </tr>
                                ) : (
                                    filteredSells.map((s) => (
                                        <tr
                                            key={s.idSell}
                                            className="bg-white border-b border-gray-100 hover:bg-gray-50 last:border-0"
                                        >
                                            <td className="px-4 py-2.5 text-xs text-slate-700 whitespace-nowrap">
                                                {s.idSell}
                                            </td>
                                            <td className="px-4 py-2.5 text-xs text-slate-700 whitespace-nowrap">
                                                {s.commandeId}
                                            </td>
                                            <td
                                                className="px-4 py-2.5 text-xs text-slate-700 max-w-[220px] truncate"
                                                title={s.nomProduit}
                                            >
                                                {s.nomProduit}
                                            </td>
                                            <td className="px-4 py-2.5 text-xs text-slate-700 whitespace-nowrap">
                                                {s.quantite}
                                            </td>
                                            <td className="px-4 py-2.5 text-xs text-slate-700 whitespace-nowrap">
                                                {Number(s.prixVente).toFixed(2)} DH
                                            </td>
                                            <td className="px-4 py-2.5 text-xs font-semibold text-slate-800 whitespace-nowrap">
                                                {Number(s.quantite * s.prixVente).toFixed(2)} DH
                                            </td>
                                            <td className="px-4 py-2.5 text-xs text-slate-700 whitespace-nowrap">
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
        </>
    );
};

export default Sells;