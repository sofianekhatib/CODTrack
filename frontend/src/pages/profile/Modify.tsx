import React, { useState, type FormEvent } from "react";
import { useAuth } from "../../context/AuthContext";
import Input from "../../components/ui/Input";
import { useNavigate } from "react-router-dom";
interface ModifyProps {
    nom?: string;
    prenom?: string;
    email?: string;
    nomBoutique?: string;
    tel?: string;
    onClose?: () => void
}
const Modify: React.FC<ModifyProps> = ({ onClose }) => {
    const { user } = useAuth();
    const [formData, setFormData] = useState<ModifyProps>({
        nom: "",
        prenom: "",
        email: "",
        nomBoutique: "",
        tel: ""
    })
    const [error, setError] = useState<string>("")
    const [success, setSuccess] = useState<string>("")
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isEditing, setIsEditing] = useState<boolean>(false)
    const handleEditClick = () => {
        setFormData({
            nom: user?.nom ?? "",
            prenom: user?.prenom ?? "",
            email: user?.email ?? "",
            nomBoutique: user?.nomBoutique ?? "",
            tel: user?.tel ?? ""
        })
        setIsEditing(true)
    }
    const navigate = useNavigate()
    const handleModify = async (e: FormEvent) => {
        e.preventDefault()
        setError("")
        setSuccess("")
        setIsLoading(true)
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL_USERS}/update/${user?.userId}`, {
                method: "PATCH",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })
            const data = await response.json()
            if (!response.ok) {
                setError(data.message || "Could not modify")
            }
            setSuccess(data.message || "Updated successfully")
            setTimeout(() => navigate("/dashboardv"), 2000)
        } catch (error) {
            setError(error instanceof Error ? error.message : "Network error. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }
    return (
        <div className="flex-1 flex flex-col">
            <div className="py-2">
                {error && (
                    <p className="rounded bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600">
                        {error}
                    </p>
                )}
                {success && (
                    <p className="rounded bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-600">
                        {success}
                    </p>
                )}
            </div>
            <div className="pt-6 max-w-2xl">
                <div className="bg-white rounded-xl border border-gray-200/80 shadow-[0_4px_16px_rgba(0,0,0,0.06)] p-6">
                    <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleModify}>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="nom" className="text-[11px] font-medium text-gray-500">
                                Last Name
                            </label>
                            <Input id="nom" value={isEditing ? formData.nom : user?.nom ?? ""} placeholder="Your last name" onChange={(e) => setFormData({ ...formData, nom: e.target.value })} />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="prenom" className="text-[11px] font-medium text-gray-500">
                                First Name
                            </label>
                            <Input id="prenom" value={isEditing ? formData.prenom : user?.prenom ?? ""} placeholder="Your first name" onChange={(e) => setFormData({ ...formData, prenom: e.target.value })} />
                        </div>

                        <div className="flex flex-col gap-1.5 sm:col-span-2">
                            <label htmlFor="email" className="text-[11px] font-medium text-gray-500">
                                Email
                            </label>
                            <Input id="email" type="email" value={isEditing ? formData.email : user?.email ?? ""} placeholder="email@example.com" onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="tel" className="text-[11px] font-medium text-gray-500">
                                Phone Number
                            </label>
                            <Input id="tel" type="tel" value={isEditing ? formData.tel : user?.tel ?? ""} placeholder="+212 6 00 00 00 00" onChange={(e) => setFormData({ ...formData, tel: e.target.value })} />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="nomBoutique" className="text-[11px] font-medium text-gray-500">
                                Shop Name
                            </label>
                            <Input id="nomBoutique" value={isEditing ? formData.nomBoutique : user?.nomBoutique ?? ""} placeholder="Shop name" onChange={(e) => setFormData({ ...formData, nomBoutique: e.target.value })} />
                        </div>

                        <div className="sm:col-span-2 flex items-center justify-end gap-2 pt-2 border-t border-gray-100 mt-2">
                            <button
                                onClick={onClose}
                                type="button"
                                className="cursor-pointer bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 text-xs font-medium px-4 py-2 rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="cursor-pointer  bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-4 py-2 rounded-lg shadow-sm transition-colors"
                            >
                                {isLoading ? "Saving ..." : "Save"}
                            </button>
                            <button
                                onClick={handleEditClick}
                                type="button"
                                className="cursor-pointer  bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-4 py-2 rounded-lg shadow-sm transition-colors"
                            >
                                Edit
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Modify;