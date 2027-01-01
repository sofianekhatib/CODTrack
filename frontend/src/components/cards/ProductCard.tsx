import React, { useState, type FormEvent } from "react";
import { Package, TrendingUp, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { createPortal } from "react-dom";
import Input from "../ui/Input";
import Button from "../ui/Button";

export interface ProductProps {
    nom: string;
    prixVente: string;
    prixAchat: string;
    stockInitial: string;
    description: string;
    image?: string;
    productId?: number;
    setProducts: React.Dispatch<React.SetStateAction<ProductProps[]>>;
}

interface UpdateProps {
    nom: string;
    description: string;
    prixAchat: string;
    prixVente: string;
    stockInitial: string;
}

const ProductCard: React.FC<ProductProps> = ({ nom, prixVente, prixAchat, stockInitial, description, image, productId, setProducts }) => {
    const vente = Number(prixVente) || 0;
    const achat = Number(prixAchat) || 0;
    const stock = Number(stockInitial) || 0;
    const marge = vente - achat;

    const formatPrice = (price: number) =>
        new Intl.NumberFormat("fr-MA", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(price);

    const [menuOpen, setMenuOpen] = useState(false);
    const [modal, setModal] = useState<"edit" | null>(null);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const [error, setError] = useState<string>("");
    const [err, setErr] = useState<string>("");
    const [succ, setSucc] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [formData, setFormData] = useState<UpdateProps>({
        nom: "",
        description: "",
        prixAchat: "",
        prixVente: "",
        stockInitial: "",
    });
    const handleClick = () => {
        setFormData({
            nom,
            description,
            prixAchat,
            prixVente,
            stockInitial,
        });
    };
    const handleUpdate = async (e: FormEvent) => {
        e.preventDefault();
        setErr("");
        setSucc("");
        setIsLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL_PRODUCTS}/${productId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (!response.ok) {
                setErr(data.message);
            } else {
                setSucc(data.message);
                setProducts((prev) =>
                    prev.map((p) => (p.productId === productId ? { ...p, ...formData } : p))
                );
                setTimeout(() => setModal(null), 1000);
            }
        } catch (err) {
            setErr(err instanceof Error ? err.message : "Network error. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };
    const handleDeleteProduct = async (productId: number) => {
        setIsDeleting(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL_PRODUCTS}/${productId}`, {
                method: "DELETE",
            });
            await response.json();
            if (response.ok) {
                setProducts((prev) => prev.filter((p) => productId !== p.productId));
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Network error. Please try again.");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <>
            <div className="group relative w-full rounded-xl border border-slate-200 bg-white p-3 transition-all hover:border-violet-200 hover:shadow-sm">
                {error && <p className="mb-2 text-[10px] text-red-500">{error}</p>}

                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-50">
                        {image ? (
                            <img src={image} alt={nom} className="h-full w-full object-cover" />
                        ) : (
                            <Package size={20} className="text-slate-300" />
                        )}
                    </div>

                    <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-semibold text-slate-800">{nom}</h3>
                        <p className="truncate text-[11px] text-slate-400">
                            {description || "No description"}
                        </p>
                    </div>

                    <button
                        type="button"
                        aria-label="Product options"
                        onClick={() => setMenuOpen((p) => !p)}
                        className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                        <MoreHorizontal size={16} />
                    </button>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-violet-50 py-1.5">
                        <p className="text-[9px] font-medium uppercase tracking-wide text-violet-500">Sale</p>
                        <p className="text-xs font-bold text-violet-700">{formatPrice(vente)}</p>
                    </div>
                    <div className="rounded-lg bg-slate-50 py-1.5">
                        <p className="text-[9px] font-medium uppercase tracking-wide text-slate-400">Cost</p>
                        <p className="text-xs font-semibold text-slate-700">{formatPrice(achat)}</p>
                    </div>
                    <div className="rounded-lg bg-slate-50 py-1.5">
                        <p className="text-[9px] font-medium uppercase tracking-wide text-slate-400">Stock</p>
                        <p className="text-xs font-semibold text-slate-700">{stock}</p>
                    </div>
                </div>

                <div className="mt-2 flex items-center justify-between px-0.5">
                    <span className="flex items-center gap-1 text-[10px] text-slate-400">
                        <TrendingUp size={11} />
                        Margin
                    </span>
                    <span className={`text-[11px] font-bold ${marge >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                        {formatPrice(marge)} MAD
                    </span>
                </div>

                {menuOpen && (
                    <>
                        <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                        <div className="absolute right-2 top-10 z-20 w-32 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                            <button
                                type="button"
                                onClick={() => {
                                    setMenuOpen(false);
                                    setModal("edit");
                                    handleClick();
                                }}
                                className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                            >
                                <Pencil size={12} />
                                Edit
                            </button>
                            <button
                                disabled={isDeleting}
                                type="button"
                                onClick={() => {
                                    setMenuOpen(false);
                                    if (productId !== undefined) handleDeleteProduct(productId);
                                }}
                                className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                            >
                                <Trash2 size={12} />
                                {isDeleting ? "Deleting..." : "Delete"}
                            </button>
                        </div>
                    </>
                )}
            </div>

            {modal === "edit" &&
                createPortal(
                    <div
                        onClick={() => setModal(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"
                        >
                            <form
                                onSubmit={handleUpdate}
                                className="relative flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:p-6"
                            >
                                <button
                                    type="button"
                                    onClick={() => setModal(null)}
                                    aria-label="Close"
                                    className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                                >
                                    ✕
                                </button>
                                <h2 className="pr-10 text-sm font-semibold text-slate-800">Modify product</h2>
                                {err && (
                                    <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                                        {err}
                                    </p>
                                )}
                                {succ && (
                                    <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-600">
                                        {succ}
                                    </p>
                                )}
                                <fieldset className="rounded-lg border border-slate-200 px-3 pb-2 pt-0">
                                    <legend className="px-2 text-xs font-semibold text-violet-700">
                                        Product Information
                                    </legend>
                                    <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                                        <div className="flex flex-col gap-0.5">
                                            <label htmlFor="nom" className="text-xs font-medium text-slate-600">
                                                Product Name
                                            </label>
                                            <Input
                                                required
                                                id="nom"
                                                name="nom"
                                                placeholder="Product name"
                                                value={formData.nom}
                                                onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                            />
                                        </div>
                                        <div className="flex flex-col gap-0.5">
                                            <label htmlFor="desc" className="text-xs font-medium text-slate-600">
                                                Description
                                            </label>
                                            <Input
                                                id="desc"
                                                name="desc"
                                                placeholder="Description"
                                                value={formData.description}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, description: e.target.value })
                                                }
                                            />
                                        </div>
                                        <div className="col-span-2 flex flex-col gap-0.5">
                                            <label htmlFor="sp" className="text-xs font-medium text-slate-600">
                                                Selling Price
                                            </label>
                                            <Input
                                                required
                                                id="sp"
                                                type="number"
                                                name="sp"
                                                placeholder="Enter your selling price"
                                                value={formData.prixVente}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, prixVente: e.target.value })
                                                }
                                            />
                                        </div>
                                        <div className="col-span-2 flex flex-col gap-0.5">
                                            <label htmlFor="bp" className="text-xs font-medium text-slate-600">
                                                Buying Price
                                            </label>
                                            <Input
                                                required
                                                id="bp"
                                                type="number"
                                                name="bp"
                                                placeholder="Enter your buying price"
                                                value={formData.prixAchat}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, prixAchat: e.target.value })
                                                }
                                            />
                                        </div>
                                        <div className="col-span-2 flex flex-col gap-0.5">
                                            <label htmlFor="stock" className="text-xs font-medium text-slate-600">
                                                Stock
                                            </label>
                                            <Input
                                                required
                                                id="stock"
                                                type="number"
                                                name="stock"
                                                placeholder="Enter your stock"
                                                value={formData.stockInitial}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, stockInitial: e.target.value })
                                                }
                                            />
                                        </div>
                                    </div>
                                </fieldset>
                                <Button disabled={isLoading} type="submit">
                                    {isLoading ? "Updating..." : "Update Product"}
                                </Button>
                            </form>
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
};

export default ProductCard;