import React, { useEffect, useState } from "react";
import ProductCard, { type ProductProps } from "../../components/cards/ProductCard";
import { useAuth } from "../../context/AuthContext";
import AddProduct from "./AddProduct";
import { SlidersHorizontal, X } from "lucide-react";

type SortKey = "name" | "priceAsc" | "priceDesc" | "marginAsc" | "marginDesc";

interface FiltersState {
    minPrice: string;
    maxPrice: string;
    sort: SortKey;
}

const defaultFilters: FiltersState = {
    minPrice: "",
    maxPrice: "",
    sort: "name",
};

const Products: React.FC = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState<ProductProps[]>([]);
    const [error, setError] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);
    const [filterOpen, setFilterOpen] = useState<boolean>(false);
    const [search, setSearch] = useState<string>("");
    const [filters, setFilters] = useState<FiltersState>(defaultFilters);

    const filteredProducts = products
        .filter((p) => {
            const matchSearch =
                p.nom.toLowerCase().includes(search.toLowerCase()) ||
                p.description.toLowerCase().includes(search.toLowerCase());
            if (!matchSearch) return false;

            const price = Number(p.prixVente) || 0;
            if (filters.minPrice && price < Number(filters.minPrice)) return false;
            if (filters.maxPrice && price > Number(filters.maxPrice)) return false;

            return true;
        })
        .sort((a, b) => {
            const marginA = (Number(a.prixVente) || 0) - (Number(a.prixAchat) || 0);
            const marginB = (Number(b.prixVente) || 0) - (Number(b.prixAchat) || 0);
            switch (filters.sort) {
                case "priceAsc":
                    return Number(a.prixVente) - Number(b.prixVente);
                case "priceDesc":
                    return Number(b.prixVente) - Number(a.prixVente);
                case "marginAsc":
                    return marginA - marginB;
                case "marginDesc":
                    return marginB - marginA;
                default:
                    return a.nom.localeCompare(b.nom);
            }
        });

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

    useEffect(() => {
        if (!filterOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFilterOpen(false);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [filterOpen]);

    const toggleAddProduct = () => setOpen((prev) => !prev);
    const closeAddProduct = () => setOpen(false);

    const resetFilters = () => setFilters(defaultFilters);
    const activeFilterCount =
        (filters.minPrice ? 1 : 0) +
        (filters.maxPrice ? 1 : 0) +
        (filters.sort !== "name" ? 1 : 0);

    const isEmpty = !isLoading && !error && products.length === 0;
    const noResults = !isLoading && !error && products.length > 0 && filteredProducts.length === 0;

    return (
        <div>
            <header className="pb-4 border-b border-gray-200/70 flex items-center justify-between gap-4">
                <h1 className="text-lg font-bold text-gray-900 shrink-0">Products</h1>
                <div className="flex items-center gap-3 flex-1 justify-end">
                    <div className="relative">
                        <button
                            type="button"
                            title="Filter"
                            aria-label="Filter"
                            onClick={() => setFilterOpen((p) => !p)}
                            className="relative p-1.5 rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-700 cursor-pointer"
                        >
                            <SlidersHorizontal className="h-3.5 w-3.5" />
                            {activeFilterCount > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-blue-600 text-[9px] font-bold text-white">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>

                        {filterOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-30"
                                    onClick={() => setFilterOpen(false)}
                                />
                                <div className="absolute right-0 top-10 z-40 w-72 rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
                                    <div className="mb-3 flex items-center justify-between">
                                        <h3 className="text-xs font-semibold text-gray-900">Filters</h3>
                                        <button
                                            type="button"
                                            onClick={() => setFilterOpen(false)}
                                            aria-label="Close"
                                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                                        >
                                            <X className="h-3.5 w-3.5" />
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        <div>
                                            <label className="mb-1 block text-[11px] font-medium text-gray-600">
                                                Price range (MAD)
                                            </label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="number"
                                                    placeholder="Min"
                                                    value={filters.minPrice}
                                                    onChange={(e) =>
                                                        setFilters({ ...filters, minPrice: e.target.value })
                                                    }
                                                    className="w-full rounded-md border border-gray-200 bg-white px-2 py-1 text-xs text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                                />
                                                <span className="text-gray-300">—</span>
                                                <input
                                                    type="number"
                                                    placeholder="Max"
                                                    value={filters.maxPrice}
                                                    onChange={(e) =>
                                                        setFilters({ ...filters, maxPrice: e.target.value })
                                                    }
                                                    className="w-full rounded-md border border-gray-200 bg-white px-2 py-1 text-xs text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="mb-1 block text-[11px] font-medium text-gray-600">
                                                Sort by
                                            </label>
                                            <select
                                                value={filters.sort}
                                                onChange={(e) =>
                                                    setFilters({ ...filters, sort: e.target.value as SortKey })
                                                }
                                                className="w-full cursor-pointer rounded-md border border-gray-200 bg-white px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                            >
                                                <option value="name">Name (A–Z)</option>
                                                <option value="priceAsc">Price (low → high)</option>
                                                <option value="priceDesc">Price (high → low)</option>
                                                <option value="marginAsc">Margin (low → high)</option>
                                                <option value="marginDesc">Margin (high → low)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                                        <button
                                            type="button"
                                            onClick={resetFilters}
                                            className="cursor-pointer text-[11px] font-semibold text-gray-500 hover:text-gray-700"
                                        >
                                            Reset
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setFilterOpen(false)}
                                            className="cursor-pointer rounded-md bg-blue-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-blue-700"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    <input
                        onChange={(e) => setSearch(e.target.value)}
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
                    {filteredProducts.map((p) => (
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
            {noResults && (
                <p className="text-gray-400 py-8 text-center text-xs">
                    No products match your search or filters
                </p>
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