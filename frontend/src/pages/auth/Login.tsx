import React, { useState, type FormEvent } from "react";
import Input from "../../components/ui/Input.tsx";
import Button from "../../components/ui/Button.tsx";
import { useAuth, type LoginProps } from "../../context/AuthContext.tsx";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Login: React.FC = () => {

    const [errors, setErrors] = useState<string>("");
    const [success, setSuccess] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [formData, setFormData] = useState<LoginProps>({
        email: "",
        password: "",
    });
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e: FormEvent) => {
        e.preventDefault();
        setErrors("");
        setSuccess("");
        setIsLoading(true);

        try {
            const res = await login(formData);
            if (!res.ok) {
                setErrors(res.message);
            } else {
                setSuccess(res.message);
            }
        } catch {
            setErrors("Network error. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-violet-50 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg shadow-violet-100/70 border border-slate-100 px-6 py-6 sm:px-8">
                <div className="mb-5 text-center">
                    <h1 className="text-2xl font-bold text-slate-900">Welcome Back</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Sign in to manage your CODTrack deliveries.
                    </p>
                </div>

                <form className="flex flex-col gap-3" onSubmit={handleLogin}>
                    {errors && (
                        <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                            {errors}
                        </p>
                    )}
                    {success && (
                        <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-600">
                            {success}
                        </p>
                    )}

                    <fieldset className="border border-slate-200 rounded-lg px-3 pb-3 pt-0">
                        <legend className="px-2 text-xs font-semibold text-violet-700">
                            Account Information
                        </legend>

                        <div className="flex flex-col gap-3">
                            <div className="flex flex-col gap-0.5">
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

                            <div className="flex flex-col gap-0.5">
                                <label htmlFor="password" className="text-xs font-medium text-slate-600">
                                    Password
                                </label>
                                <Input
                                    required
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>
                    </fieldset>

                    <div className="flex justify-end">
                        <Link
                            to="/forgot-password"
                            className="text-xs font-semibold text-violet-600 hover:text-violet-700"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? "Signing in..." : "Sign In"}
                    </Button>

                    <div className="flex items-center justify-between gap-4">
                        <p className="text-center text-xs text-slate-500">
                            Don't have an account?{" "}
                            <Link to="/register" className="font-semibold text-violet-600 hover:text-violet-700">
                                Create account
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

export default Login;