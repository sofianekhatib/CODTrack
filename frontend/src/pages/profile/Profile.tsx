import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Modify from "./Modify";
import { useNavigate } from "react-router-dom";
const Icon = ({ d, className = "w-4 h-4" }: { d: string; className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d={d} />
    </svg>
);
const Profile: React.FC = () => {
    const { user } = useAuth();
    const [open, setOpen] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string>("")
    const [success, setSuccess] = useState<string>("")
    const navigate = useNavigate()
    const toggleModify = () => setOpen(prev => !prev);
    const closeModify = () => setOpen(false);
    const DeleteAccount = async () => {
        setError("")
        setSuccess("")
        setIsLoading(true)
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL_USERS}/delete/${user?.userId}`, {
                method: "DELETE",
                credentials: "include"
            })
            const data = await response.json()
            if (!response.ok) {
                setError(data.message || "Could not delete")
                return
            }
            setSuccess(data.message || "Account deleted")
            setTimeout(() => navigate("/"))
        } catch (error) {
            setError(error instanceof Error ? error.message : "Network error. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }
    const handleDeleteAccount = () => {
        const isConfirm = window.confirm("Do you want to delete you account ?")
        if (isConfirm) {
            DeleteAccount()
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
            <header className="pb-4 border-b border-gray-200/70 flex items-center justify-between gap-4">
                <h1 className="text-lg font-bold text-gray-900 shrink-0">Profile</h1>
                <div className="flex items-center gap-3 flex-1 justify-end">
                    {open ? (
                        <button
                            onClick={closeModify}
                            type="button"
                            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                            <Icon d="M18 6L6 18M6 6l12 12" className="w-3.5 h-3.5" />
                            Close
                        </button>
                    ) : (
                        <button
                            onClick={toggleModify}
                            type="button"
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                            <Icon d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" className="w-3.5 h-3.5" />
                            Edit
                        </button>
                    )}
                </div>
            </header>

            {open ? (
                <Modify onClose={closeModify} />
            ) : (
                <div className="pt-6 max-w-2xl">
                    <div className="bg-white rounded-xl border border-gray-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] p-6">
                        <div className="flex items-center gap-4 pb-5 border-b border-gray-100">
                            <div className="w-16 h-16 rounded-full bg-blue-600 text-white text-lg font-bold flex items-center justify-center shrink-0">
                                {user?.prenom?.charAt(0) || "U"}
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-base font-bold text-gray-900 truncate">
                                    {user?.prenom} {user?.nom}
                                </h2>
                                <p className="text-xs text-gray-500 truncate">
                                    {user?.nomBoutique || "Seller"}
                                </p>
                            </div>
                        </div>

                        <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50/70 border border-gray-100">
                                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-blue-600 flex items-center justify-center shrink-0">
                                    <Icon d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[11px] font-medium text-gray-400 mb-0.5">Last Name</p>
                                    <p className="text-xs font-semibold text-gray-800 break-words">{user?.nom || "—"}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50/70 border border-gray-100">
                                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-blue-600 flex items-center justify-center shrink-0">
                                    <Icon d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[11px] font-medium text-gray-400 mb-0.5">First Name</p>
                                    <p className="text-xs font-semibold text-gray-800 break-words">{user?.prenom || "—"}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50/70 border border-gray-100 sm:col-span-2">
                                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-blue-600 flex items-center justify-center shrink-0">
                                    <Icon d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm18 2l-10 7L2 6" className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[11px] font-medium text-gray-400 mb-0.5">Email</p>
                                    <p className="text-xs font-semibold text-gray-800 break-words">{user?.email || "—"}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50/70 border border-gray-100">
                                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-blue-600 flex items-center justify-center shrink-0">
                                    <Icon d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[11px] font-medium text-gray-400 mb-0.5">Phone Number</p>
                                    <p className="text-xs font-semibold text-gray-800 break-words">{user?.tel || "—"}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50/70 border border-gray-100">
                                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-blue-600 flex items-center justify-center shrink-0">
                                    <Icon d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[11px] font-medium text-gray-400 mb-0.5">Shop Name</p>
                                    <p className="text-xs font-semibold text-gray-800 break-words">{user?.nomBoutique || "—"}</p>
                                </div>
                            </div>
                            <div><button disabled={isLoading} onClick={handleDeleteAccount} className="bg-red-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1 shrink-0 cursor-pointer ">{isLoading ? "Deleting ..." : "Delete Account"}</button></div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
export default Profile;