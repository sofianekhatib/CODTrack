import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { NavLink, Outlet } from "react-router-dom";
import Notification from "../../components/notification/Notification";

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

const navItems = [
    { to: "/dashboardv", label: "Home", end: true, icon: "M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" },
    { to: "/dashboardv/products", label: "Products", icon: "M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" },
    { to: "/dashboardv/commandes", label: "Orders", icon: "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" },
    { to: "/dashboardv/sells", label: "Sells", icon: "M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" },
    { to: "/dashboardv/statistiques", label: "Statistics", icon: "M18 20V10M12 20V4M6 20v-6" },
];

const DashboardVendeur: React.FC = () => {
    const { user, logout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
    const [notify, setOpenNotify] = useState<boolean>(false);

    const handleLogout = () => {
        if (window.confirm("Do you want to logout?")) {
            logout();
        }
    };

    return (
        <div className="flex h-screen overflow-hidden font-sans text-gray-800 bg-gray-50">

            <aside className={`h-screen bg-white border-r border-gray-200/80 flex flex-col shrink-0 transition-all duration-300 ease-in-out ${sidebarOpen ? "w-56" : "w-16"}`}>
                <div className="flex-1 min-h-0 overflow-y-auto p-3">

                    <div
                        className={`flex items-center gap-3 mb-4 mt-2 ${
                            sidebarOpen ? "px-2 py-3 bg-gray-50 rounded-xl" : "justify-center"
                        }`}
                    >
                        <div className="relative shrink-0">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white text-xs font-bold flex items-center justify-center">
                                {user?.prenom?.charAt(0) || "U"}
                            </div>
                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
                        </div>

                        {sidebarOpen && (
                            <div className="flex flex-col min-w-0">
                                <span className="text-sm font-semibold text-gray-900 truncate">
                                    {user?.prenom} {user?.nom}
                                </span>
                                <span className="text-[10px] text-gray-500">Connected</span>
                            </div>
                        )}
                    </div>

                    <div className="border-t border-gray-100 mb-3" />

                    <nav className="space-y-1 text-xs font-medium text-gray-600">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                title={!sidebarOpen ? item.label : undefined}
                                className={({ isActive }) =>
                                    `flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-colors ${!sidebarOpen ? "justify-center px-2" : ""
                                    } ${isActive
                                        ? "bg-blue-600 text-white shadow-sm"
                                        : "hover:bg-gray-50"
                                    }`
                                }
                            >
                                <Icon d={item.icon} className="w-4 h-4 shrink-0" />
                                {sidebarOpen && <span>{item.label}</span>}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                <div className="shrink-0 space-y-1 text-[11px] p-3 pt-3 border-t border-gray-100">

                    <NavLink
                        to="/dashboardv/profile"
                        title={!sidebarOpen ? "Profile" : undefined}
                        className={({ isActive }) =>
                            `flex items-center gap-2 px-2 py-2 rounded-md font-medium transition-colors ${!sidebarOpen ? "justify-center" : ""
                            } ${isActive
                                ? "bg-gray-100 text-gray-900"
                                : "text-gray-500 hover:bg-gray-50"
                            }`
                        }
                    >
                        <Icon d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" className="w-3.5 h-3.5" />
                        {sidebarOpen && "Profile"}
                    </NavLink>

                    <button
                        onClick={handleLogout}
                        title={!sidebarOpen ? "Logout" : undefined}
                        className={`w-full flex items-center gap-2 px-2 py-2 text-red-600 hover:bg-red-50 rounded-md font-medium ${!sidebarOpen ? "justify-center" : ""
                        }`}
                    >
                        <Icon d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" className="w-3.5 h-3.5" />
                        {sidebarOpen && "Logout"}
                    </button>
                </div>
            </aside>

            <main className="flex-1 min-w-0 min-h-0 overflow-y-auto">

                <header className="h-12 bg-white border-b border-gray-200/70 flex items-center justify-between px-5 sticky top-0 z-20">

                    <div className="flex items-center">
                        <button
                            onClick={() => setSidebarOpen(prev => !prev)}
                            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors cursor-pointer"
                            title="Toggle sidebar"
                        >
                            <Icon d="M3 6h18M3 12h18M3 18h18" className="w-5 h-5" />
                        </button>

                        <span className="ml-3 text-xs text-gray-400">
                            Dashboard
                        </span>
                    </div>

                    <button
                        onClick={() => setOpenNotify(prev => !prev)}
                        type="button"
                        title="Notifications"
                        className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors cursor-pointer"
                    >
                        <Icon
                            d="M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"
                            className="w-5 h-5"
                        />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
                    </button>
                    {notify && <Notification />}
                </header>

                <div className="p-6">
                    <Outlet />
                </div>

            </main>
        </div>
    );
};

export default DashboardVendeur;