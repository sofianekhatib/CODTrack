import React, { useState, type FormEvent } from "react";
import Input from "../../components/ui/Input.tsx";
import Button from "../../components/ui/Button.tsx";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface RegisterFormData {
    nom: string;
    prenom: string;
    email: string;
    nomBoutique: string;
    tel: string;
    password: string;
}

const Register: React.FC = () => {
    const [formData, setFormData] = useState<RegisterFormData>({
        nom: "",
        prenom: "",
        email: "",
        nomBoutique: "",
        tel: "",
        password: "",
    });
    const [error, setError] = useState<string>("");
    const [success, setSuccess] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const navigate = useNavigate();

    const handleRegister = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setIsLoading(true);

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL_USERS}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Registration failed");
                return;
            }

            setSuccess(data.message || "Account created successfully!");
            setTimeout(() => navigate("/login"), 2000);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Network error. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8">
            <div className="w-full max-w-xl rounded-2xl border border-slate-100 bg-white p-5 shadow-xl shadow-violet-100/60 sm:p-8">
                <div className="mb-2 text-center">
                    <h2 className="text-xl font-bold text-slate-900">Create your account</h2>
                    <p className="mt-1 text-sm text-slate-500">Get started with CODTrack today.</p>
                </div>

                <form className="flex flex-col gap-1.5" onSubmit={handleRegister}>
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
                    <fieldset className="rounded-lg border border-slate-200 px-3 pb-2 pt-0">
                        <legend className="px-2 text-xs font-semibold text-violet-700">Personal Information</legend>
                        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                            <div className="flex flex-col gap-0.5">
                                <label htmlFor="firstName" className="text-xs font-medium text-slate-600">
                                    First Name
                                </label>
                                <Input
                                    required
                                    id="firstName"
                                    name="firstName"
                                    placeholder="First name"
                                    value={formData.prenom}
                                    onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                                />
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <label htmlFor="lastName" className="text-xs font-medium text-slate-600">
                                    Last Name
                                </label>
                                <Input
                                    required
                                    id="lastName"
                                    name="lastName"
                                    placeholder="Last name"
                                    value={formData.nom}
                                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                />
                            </div>
                            <div className="col-span-2 flex flex-col gap-0.5">
                                <label htmlFor="email" className="text-xs font-medium text-slate-600">
                                    Email Address
                                </label>
                                <Input
                                    required
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>
                    </fieldset>

                    <fieldset className="rounded-lg border border-slate-200 px-3 pb-2 pt-0">
                        <legend className="px-2 text-xs font-semibold text-violet-700">Business Information</legend>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="flex flex-col gap-0.5">
                                <label htmlFor="shopName" className="text-xs font-medium text-slate-600">
                                    Shop Name
                                </label>
                                <Input
                                    required
                                    id="shopName"
                                    name="shopName"
                                    placeholder="Shop name"
                                    value={formData.nomBoutique}
                                    onChange={(e) => setFormData({ ...formData, nomBoutique: e.target.value })}
                                />
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <label htmlFor="phone" className="text-xs font-medium text-slate-600">
                                    Phone Number
                                </label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    name="phone"
                                    placeholder="ex : 0600000000"
                                    value={formData.tel}
                                    onChange={(e) => setFormData({ ...formData, tel: e.target.value })}
                                />
                            </div>
                        </div>
                    </fieldset>

                    <fieldset className="rounded-lg border border-slate-200 px-3 pb-2 pt-0">
                        <legend className="px-2 text-xs font-semibold text-violet-700">Security</legend>
                        <div className="flex flex-col gap-0.5">
                            <label htmlFor="password" className="text-xs font-medium text-slate-600">
                                Password
                            </label>
                            <Input
                                required
                                id="password"
                                type="password"
                                name="password"
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </fieldset>

                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? "Creating Account..." : "Create Account"}
                    </Button>

                    <div className="flex items-center justify-between gap-4">
                        <p className="text-xs text-slate-500">
                            Already have an account?{" "}
                            <Link to="/login" className="font-semibold text-violet-600 hover:text-violet-700">
                                Sign in
                            </Link>
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-700"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Go back
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;