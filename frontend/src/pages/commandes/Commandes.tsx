import React, { useState, useEffect } from "react";
import { type ProductProps } from "../../components/cards/ProductCard";
import { useAuth } from "../../context/AuthContext";
import { Pencil, Trash2 } from "lucide-react";

interface CommandeForm {
    nomClt: string;
    telClt: string;
    villeClt: string;
    adresseClt: string;
    productId: string;
    quantite: string;
    status: string;
    prixVente: string;
    fraisLivraison: string;
    canal: string;
    remarque: string;
}

interface CommandeProps {
    commandeId: number;
    nomClt: string;
    telClt: string;
    villeClt: string;
    adresseClt: string;
    productId: number;
    nomProduit: string;
    quantite: number;
    status: string;
    prixVente: number;
    fraisLivraison: number;
    canal: string;
    remarque: string;
}

interface ModifyCommandeData {
    nomClt: string;
    telClt: string;
    villeClt: string;
    adresseClt: string;
    productId: number;
    quantite: number;
    status: string;
    prixVente: number;
    fraisLivraison: number;
    canal: string;
    remarque: string;
}

interface StatsProps {
    total: number;
}

const initialForm: CommandeForm = {
    nomClt: "",
    telClt: "",
    villeClt: "",
    adresseClt: "",
    productId: "",
    quantite: "1",
    status: "en_attente",
    prixVente: "",
    fraisLivraison: "",
    canal: "",
    remarque: ""
};

const columns = [
    "Client",
    "Phone",
    "City",
    "Address",
    "Product",
    "Qty",
    "Status",
    "Price",
    "Delivery",
    "Channel",
    "Note",
    "Actions"
];

const inputClass =
    "w-full min-w-0 px-2 py-1.5 text-[11px] border border-gray-200 rounded-md bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const Commandes: React.FC = () => {
    const { user } = useAuth();

    const [products, setProducts] = useState<ProductProps[]>([]);
    const [commandes, setCommandes] = useState<CommandeProps[]>([]);
    const [stats, setStats] = useState<StatsProps | null>(null);

    const [form, setForm] = useState<CommandeForm>(initialForm);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const filteredCommandes = commandes.filter(c =>
        c.nomClt?.toLowerCase().includes(search.toLowerCase()) ||
        c.telClt?.includes(search) ||
        c.villeClt?.toLowerCase().includes(search.toLowerCase()) ||
        c.adresseClt?.toLowerCase().includes(search.toLowerCase()) ||
        c.nomProduit?.toLowerCase().includes(search.toLowerCase()) ||
        c.canal?.toLowerCase().includes(search.toLowerCase())
    );

    const showSuccess = (message: string) => {
        setSuccess(message);
        setTimeout(() => setSuccess(""), 1000);
    };

    const getAllCommandes = async () => {
        if (!user?.userId) return;

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL_COMMANDES}/${user.userId}`,
                {
                    method: "GET",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Error while loading");
            }

            setCommandes(data.cmds || []);
            setStats(data.stats || null);

        } catch (err) {
            setError(err instanceof Error ? err.message : "Network error");
            setCommandes([]);
            setStats(null);
        }
    };

    const getAllProducts = async () => {
        if (!user?.userId) return;

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL_PRODUCTS}/${user.userId}`,
                {
                    method: "GET",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "No data found");
            }

            setProducts(data.data || []);

        } catch (err) {
            setError(err instanceof Error ? err.message : "Network error");
            setProducts([]);
        }
    };

    useEffect(() => {
        if (user?.userId) {
            getAllProducts();
            getAllCommandes();
        }
    }, [user?.userId]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCancel = () => {
        setForm(initialForm);
        setEditingId(null);
        setError("");
        setSuccess("");
    };

    const handleEdit = (c: CommandeProps) => {
        setEditingId(c.commandeId);

        setForm({
            nomClt: c.nomClt,
            telClt: c.telClt,
            villeClt: c.villeClt,
            adresseClt: c.adresseClt,
            productId: String(c.productId),
            quantite: String(c.quantite),
            status: c.status,
            prixVente: String(c.prixVente),
            fraisLivraison: String(c.fraisLivraison),
            canal: c.canal,
            remarque: c.remarque
        });
    };

    const handleModify = async (
        commandeId: number,
        data: ModifyCommandeData
    ) => {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL_COMMANDES}/${commandeId}`,
            {
                method: "PUT",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.details?.map((d: { message: string }) => d.message).join(", ") ||
                result.message ||
                "Error while updating"
            );
        }

        return result;
    };

    const handleCreate = async () => {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL_COMMANDES}/${user?.userId}/${form.productId}`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nomClt: form.nomClt,
                    telClt: form.telClt,
                    villeClt: form.villeClt,
                    adresseClt: form.adresseClt,
                    quantite: Number(form.quantite),
                    status: form.status,
                    prixVente: Number(form.prixVente),
                    fraisLivraison: Number(form.fraisLivraison),
                    canal: form.canal,
                    remarque: form.remarque
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.details?.map((d: { message: string }) => d.message).join(", ") ||
                data.message ||
                "Error while creating"
            );
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!user?.userId) {
            setError("User not connected");
            return;
        }

        if (!form.productId) {
            setError("Please select a product");
            return;
        }

        setLoading(true);

        try {
            if (editingId !== null) {
                await handleModify(editingId, {
                    nomClt: form.nomClt,
                    telClt: form.telClt,
                    villeClt: form.villeClt,
                    adresseClt: form.adresseClt,
                    productId: Number(form.productId),
                    quantite: Number(form.quantite),
                    status: form.status,
                    prixVente: Number(form.prixVente),
                    fraisLivraison: Number(form.fraisLivraison),
                    canal: form.canal,
                    remarque: form.remarque
                });

                showSuccess("Order updated successfully!");
            } else {
                await handleCreate();
                showSuccess("Order added successfully!");
            }

            setEditingId(null);
            setForm(initialForm);
            await getAllCommandes();

        } catch (err) {
            setError(err instanceof Error ? err.message : "Network error");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (commandeId: number) => {
        setError("");
        setSuccess("");

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL_COMMANDES}/${commandeId}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Error while deleting");
            }

            setCommandes(prev =>
                prev.filter(c => c.commandeId !== commandeId)
            );

            showSuccess("Order deleted successfully!");

        } catch (err) {
            setError(err instanceof Error ? err.message : "Network error");
        }
    };

    const renderFormRow = () => (
        <tr className="bg-blue-50/40 border-t-2 border-blue-200">
            <td className="px-1.5 py-2">
                <input name="nomClt" value={form.nomClt} onChange={handleChange} placeholder="Name" required className={inputClass} />
            </td>
            <td className="px-1.5 py-2">
                <input name="telClt" value={form.telClt} onChange={handleChange} placeholder="Phone" required className={inputClass} />
            </td>
            <td className="px-1.5 py-2">
                <input name="villeClt" value={form.villeClt} onChange={handleChange} placeholder="City" required className={inputClass} />
            </td>
            <td className="px-1.5 py-2">
                <input name="adresseClt" value={form.adresseClt} onChange={handleChange} placeholder="Address" required className={inputClass} />
            </td>
            <td className="px-1.5 py-2">
                <select name="productId" value={form.productId} onChange={handleChange} required className={inputClass}>
                    <option value="">Choose</option>
                    {products.map(p => (
                        <option key={p.productId} value={p.productId}>
                            {p.nom}
                        </option>
                    ))}
                </select>
            </td>
            <td className="px-1.5 py-2">
                <input type="number" name="quantite" value={form.quantite} onChange={handleChange} min="1" required className={inputClass} />
            </td>
            <td className="px-1.5 py-2">
                <select name="status" value={form.status} onChange={handleChange} className={inputClass} required>
                    <option value="en_attente">Pending</option>
                    <option value="confirmee">Confirmed</option>
                    <option value="annulee">Cancelled</option>
                    <option value="livree">Delivered</option>
                </select>
            </td>
            <td className="px-1.5 py-2">
                <input type="number" step="0.01" name="prixVente" value={form.prixVente} onChange={handleChange} placeholder="Price" min="0" required className={inputClass} />
            </td>
            <td className="px-1.5 py-2">
                <input type="number" name="fraisLivraison" value={form.fraisLivraison} onChange={handleChange} placeholder="Fee" min="0" step="0.01" required className={inputClass} />
            </td>
            <td className="px-1.5 py-2">
                <select name="canal" value={form.canal} onChange={handleChange} className={inputClass}>
                    <option value="">Channel</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Instagram">Instagram</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Autre">Other</option>
                </select>
            </td>
            <td className="px-1.5 py-2">
                <input name="remarque" value={form.remarque} onChange={handleChange} placeholder="Note" className={inputClass} />
            </td>
            <td className="px-1.5 py-2">
                <div className="flex items-center gap-1">
                    <button type="submit" disabled={loading} className="w-6 h-6 rounded bg-blue-600 text-white text-xs cursor-pointer disabled:opacity-50">
                        {loading ? "..." : "✓"}
                    </button>
                    <button type="button" onClick={handleCancel} className="w-6 h-6 rounded bg-gray-100 text-gray-500 text-xs cursor-pointer">
                        ✕
                    </button>
                </div>
            </td>
        </tr>
    );

    const renderCommandeRow = (c: CommandeProps) => (
        <tr key={c.commandeId} className="bg-white border-b border-gray-100 hover:bg-gray-50">
            <td className="px-1.5 py-2 text-[11px] truncate" title={c.nomClt}>{c.nomClt}</td>
            <td className="px-1.5 py-2 text-[11px] truncate" title={c.telClt}>{c.telClt}</td>
            <td className="px-1.5 py-2 text-[11px] truncate" title={c.villeClt}>{c.villeClt}</td>
            <td className="px-1.5 py-2 text-[11px] truncate" title={c.adresseClt}>{c.adresseClt}</td>
            <td className="px-1.5 py-2 text-[11px] truncate" title={c.nomProduit}>{c.nomProduit}</td>
            <td className="px-1.5 py-2 text-[11px]">{c.quantite}</td>
            <td className="px-1.5 py-2 text-[10px] truncate">
                <span className="rounded-full bg-yellow-100 px-1.5 py-1 text-yellow-700">
                    {c.status}
                </span>
            </td>
            <td className="px-1.5 py-2 text-[11px] truncate">{c.prixVente} DH</td>
            <td className="px-1.5 py-2 text-[11px] truncate">{c.fraisLivraison} DH</td>
            <td className="px-1.5 py-2 text-[11px] truncate" title={c.canal}>{c.canal}</td>
            <td className="px-1.5 py-2 text-[11px] truncate" title={c.remarque}>{c.remarque}</td>
            <td className="px-1.5 py-2">
                <div className="flex items-center justify-center gap-1">
                    <button onClick={() => handleEdit(c)} type="button" title="Edit" className="p-1 rounded text-blue-600 hover:bg-blue-50 cursor-pointer">
                        <Pencil size={13} />
                    </button>
                    <button onClick={() => handleDelete(c.commandeId)} type="button" title="Delete" className="p-1 rounded text-red-500 hover:bg-red-50 cursor-pointer">
                        <Trash2 size={13} />
                    </button>
                </div>
            </td>
        </tr>
    );

    return (
        <>
            <header className="pb-3 border-b border-gray-200/70 flex items-center justify-between gap-3">
                <h1 className="text-base font-bold text-gray-900">
                    Orders
                </h1>

                <div className="flex items-center gap-3">
                    <input
                        type="search"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search..."
                        className="w-44 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-[11px] outline-none focus:ring-2 focus:ring-blue-100"
                    />

                    <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                        {stats?.total ?? 0} orders
                    </span>
                </div>
            </header>

            <div className="pt-4 space-y-3">
                {error && (
                    <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-md p-2">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="text-xs text-green-600 bg-green-50 border border-green-100 rounded-md p-2">
                        {success}
                    </p>
                )}

                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                    <form onSubmit={handleSubmit}>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1050px] text-left border-collapse table-fixed">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200">
                                        {columns.map(column => (
                                            <th key={column} className="px-2 py-2 text-[10px] font-semibold text-gray-500 uppercase tracking-wide">
                                                {column}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {renderFormRow()}
                                </tbody>
                            </table>
                        </div>
                    </form>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[1050px] table-fixed text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200">
                                    {columns.map(column => (
                                        <th key={column} className="px-1.5 py-2 text-[10px] font-semibold text-gray-500 uppercase tracking-wide truncate">
                                            {column}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {filteredCommandes.length === 0 ? (
                                    <tr>
                                        <td colSpan={12} className="px-2 py-8 text-center text-xs text-gray-400">
                                            {search ? "No results found" : "No orders available"}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredCommandes.map(renderCommandeRow)
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Commandes;