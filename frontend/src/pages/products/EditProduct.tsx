import React, { useState } from "react"
import Input from "../../components/ui/Input"
import Button from "../../components/ui/Button"
interface UpdateProps {
    nom: string,
    description: string,
    prixAchat: string,
    prixVente: string,
    stockInitial: string,
}
const EditProduct: React.FC = ({ close }) => {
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
            nom: pr
        })
    }
    return (
        <form
            className="relative flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:p-6">
            <button
                type="button"
                onClick={close}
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
    )
}
export default EditProduct