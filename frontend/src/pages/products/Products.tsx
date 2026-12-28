import React, { useEffect, useState } from "react";
import ProductCard, { type ProductProps } from "../../components/cards/ProductCard";
import { useAuth } from "../../context/AuthContext";
import AddProduct from "./AddProduct";
const Products: React.FC = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState<ProductProps[]>([]);
    const [error, setError] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);
    useEffect(() => {
        if (!user?.userId) return;
        const getAllProducts = async () => {
            setError("");
            setIsLoading(true);
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL_PRODUCTS}/${user.userId}`,
                    { method: "GET", credentials: "include" }
                );
                const data = await response.json();
                if (!response.ok) {
                    setError(data.message || "No data found");
                    setProducts([]);
                    return;
                }
                setProducts(data.data || []);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Network error. Please try again.");
                setProducts([]);
            } finally {
                setIsLoading(false);
            }
        };
        getAllProducts();
    }, [user?.userId]);
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);
    const toggleAddProduct = () => setOpen((prev) => !prev);
    const closeAddProduct = () => setOpen(false);
    const isEmpty = !isLoading && !error && products.length === 0;
    return (
        <div>
            <header className="pb-4 border-b border-gray-200/70 flex items-center justify-between gap-4">
                <h1 className="text-lg font-bold text-gray-900 shrink-0">Products</h1>
                <div className="flex items-center gap-3 flex-1 justify-end">
                    <input
                        type="search"
                        placeholder="Search products..."
                        className="w-full max-w-xs bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <button
                        onClick={toggleAddProduct}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                        <span>+</span> Add product
                    </button>
                </div>
            </header>
            {isLoading && (
                <p className="text-gray-400 py-8 text-center text-xs">Loading products…</p>
            )}
            {!isLoading && error && (
                <p className="text-red-500 bg-red-50 border border-red-100 rounded-lg py-3 px-4 mt-4 text-xs">
                    {error}
                </p>
            )}
            {!isLoading && !error && products.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 py-4">
                    {products.map((p) => (
                        <ProductCard
                            key={p.productId}
                            nom={p.nom}
                            productId={p.productId}
                            setProducts={setProducts}
                            description={p.description}
                            prixVente={p.prixVente}
                            prixAchat={p.prixAchat}
                            stockInitial={p.stockInitial}
                            image={`http://localhost:5000/uploads/${p.image}`}
                        />
                    ))}
                </div>
            )}
            {isEmpty && (
                <p className="text-gray-400 py-8 text-center text-xs">No products available</p>
            )}
            {open && (
                <div
                    role="presentation"
                    onClick={closeAddProduct}
                    className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-sm"
                >
                    <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
                        <div
                            role="dialog"
                            aria-modal="true"
                            aria-label="Add product"
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-2xl"
                        >
                            <AddProduct close={closeAddProduct} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;