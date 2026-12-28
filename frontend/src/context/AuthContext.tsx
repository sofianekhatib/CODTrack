import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface User {
    userId: number;
    nom: string;
    prenom: string;
    email: string;
    nomBoutique: string;
    tel: string;
    role: string;
}

export interface LoginProps {
    email: string;
    password: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (credentials: LoginProps) => Promise<{ ok: boolean; message: string }>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL_USERS}/me`, {
            credentials: "include",
        })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                const loggedUser = data?.user?.user || null;
                setUser(loggedUser);
                if (loggedUser) {
                    navigate(loggedUser.role === "Admin" ? "/dashboarda" : "/dashboardv", { replace: true });
                }
            })
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    const login = async ({ email, password }: LoginProps) => {
        const response = await fetch(`${import.meta.env.VITE_API_URL_USERS}/login`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            return { ok: false, message: data.message || "Login failed" };
        }

        const loggedUser = data.user?.user || data.user || data;
        setUser(loggedUser);

        setTimeout(() => {
            navigate(loggedUser.role === "Admin" ? "/dashboarda" : "/dashboardv");
        }, 1500);

        return { ok: true, message: data.message || "Logged in successfully!" };
    };

    const logout = async () => {
        await fetch(`${import.meta.env.VITE_API_URL_USERS}/logout`, {
            method: "POST",
            credentials: "include",
        });
        setUser(null);
        navigate("/login");
    };

    if (loading) return null;

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
}
