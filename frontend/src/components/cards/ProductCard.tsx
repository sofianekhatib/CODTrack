import React, { useState } from "react";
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
    setProducts: React.Dispatch<React.SetStateAction<ProductProps[]>>
}
interface UpdateProps {
    nom: string,
    description: string,
    prixAchat: string,
    prixVente: string,
    stockInitial: string,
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
    const [isDeleting, setIsDeleting] = useState<boolean>(false)
    const [error, setError] = useState<string>("")
    const [success, setSuccess] = useState<string>("")
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [formData, setFormData] = useState<UpdateProps>({
        nom: "",
        description: "",
        prixAchat: "",
        prixVente: "",
        stockInitial: ""
    })
    const handleClick = () => {
        setFormData({
            nom: nom,
            description: description,
            prixAchat: prixAchat,
            prixVente: prixVente,
            stockInitial: stockInitial
        })
    }
    const handleDeleteProduct = async (productId: number) => {
        setIsDeleting(true)
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL_PRODUCTS}/${productId}`, {
                method: "DELETE"
            })
            await response.json()
            if (response.ok) {
                setProducts(prev => prev.filter(p => productId != p.productId))
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Network error. Please try again.");
        } finally {
            setIsDeleting(false)
        }
    }
    return (
        <>
            <div className="relative w-full max-w-[220px] rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow-md">
                {error && (
                    <p>{error}</p>
                )}
                <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-t-lg bg-slate-50">
                    {image ? (
                        <img src={image} alt={nom} className="h-full w-full object-cover" />
                    ) : (
                        <Package size={32} className="text-slate-300" />
                    )}
                </div>

                <button
                    type="button"
                    aria-label="Product options"
                    onClick={() => setMenuOpen((p) => !p)}
                    className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-slate-500 shadow-sm ring-1 ring-black/5 hover:bg-white hover:text-slate-800 cursor-pointer">
                    <MoreHorizontal size={14} />
                </button>

                {menuOpen && (
                    <>
                        <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                        <div className="absolute right-2 top-10 z-20 w-32 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                            <button
                                type="button"
                                onClick={() => { setMenuOpen(false); setModal("edit"); handleClick() }}
                                className="flex w-full items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer">
                                <Pencil size={12} />
                                Modifier
                            </button>
                            <button
                                disabled={isDeleting}
                                type="button"
                                onClick={() => { setMenuOpen(false); handleDeleteProduct(productId) }}
                                className="flex w-full items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer">
                                <Trash2 size={12} />
                                {isDeleting ? "Deleting ..." : "Delete"}
                            </button>
                        </div>
                    </>
                )}

                <div className="p-3">
                    <h3 className="truncate text-sm font-semibold text-slate-800">{nom}</h3>
                    <p className="mt-0.5 truncate text-xs text-slate-400">
                        {description || "Aucune description"}
                    </p>
                    <div className="mt-3 rounded-md bg-blue-50 px-2.5 py-2">
                        <p className="text-[10px] text-blue-600">Prix de vente</p>
                        <p className="mt-0.5 text-base font-bold text-blue-700">
                            {formatPrice(vente)}
                            <span className="ml-1 text-[10px] font-medium">MAD</span>
                        </p>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                        <div className="rounded-md border border-slate-100 p-2">
                            <p className="text-[10px] text-slate-400">Prix d'achat</p>
                            <p className="mt-1 truncate text-xs font-semibold text-slate-700">
                                {formatPrice(achat)}
                            </p>
                        </div>
                        <div className="rounded-md border border-slate-100 p-2">
                            <p className="text-[10px] text-slate-400">Stock</p>
                            <p className="mt-1 text-xs font-semibold text-slate-700">
                                {stock} unités
                            </p>
                        </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2">
                        <span className="flex items-center gap-1 text-[10px] text-slate-500">
                            <TrendingUp size={12} />
                            Marge
                        </span>
                        <span
                            className={`text-xs font-bold ${marge >= 0 ? "text-green-600" : "text-red-600"}`}>
                            {formatPrice(marge)} MAD
                        </span>
                    </div>
                </div>
            </div>

            {modal === "edit" &&
                createPortal(
                    <div
                        onClick={() => setModal(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                        <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
                            <form
                                className="relative flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:p-6">
                                <button
                                    type="button"
                                    onClick={() => setModal(null)}
                                    aria-label="Close"
                                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer">
                                    ✕
                                </button>
                                <h2 className="pr-10 text-sm font-semibold text-slate-800">Modify product</h2>
                                {error && (
                                    <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                                        {error}
                                    </p>
                                )}
                                {success && (
                                    <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-600">
                                        {success}
                                    </p>
                                )}
                                <fieldset className="rounded-lg border border-slate-200 px-3 pb-2 pt-0">
                                    <legend className="px-2 text-xs font-semibold text-violet-700">Product Information</legend>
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
                                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                                                onChange={(e) => setFormData({ ...formData, prixVente: e.target.value })}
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
                                                onChange={(e) => setFormData({ ...formData, prixAchat: e.target.value })}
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
                                                onChange={(e) => setFormData({ ...formData, stockInitial: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </fieldset>
                                <Button type="submit" children={isLoading ? "Adding ..." : "Add Product"} />
                            </form>
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
};

export default ProductCard;