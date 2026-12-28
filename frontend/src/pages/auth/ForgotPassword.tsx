
import React, { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/ui/Input.tsx";
import Button from "../../components/ui/Button.tsx";

interface ResetProps {
    email: string;
    otp: string;
    newPassword: string;
}

const ForgotPassword: React.FC = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState<ResetProps>({
        email: "",
        otp: "",
        newPassword: "",
    });

    const [error, setError] = useState<string>("");
    const [success, setSuccess] = useState<string>("");
    const [isForgoting, setIsForgoting] = useState<boolean>(false);
    const [isReseting, setIsReseting] = useState<boolean>(false);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSendOTP = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!formData.email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        setIsForgoting(true)

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL_USERS}/forgot-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: formData.email,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to send OTP.");
                return;
            }

            setSuccess(
                data.message || `An OTP has been sent to ${formData.email}.`
            );

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Network error. Please try again."
            );
        } finally {
            setIsForgoting(false);
        }
    };
    const handleResetPassword = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setIsReseting(true);

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL_USERS}/reset-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Password reset failed.");
                return;
            }

            setSuccess(data.message || "Password reset successfully!");

            setTimeout(() => {
                navigate("/login");
            }, 2000);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Network error. Please try again."
            );
        } finally {
            setIsReseting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-violet-50 px-4 py-8">
            <div className="w-full max-w-4xl rounded-2xl border border-slate-100 bg-white px-6 py-6 shadow-lg shadow-violet-100/70 sm:px-8 sm:py-8">
                <div className="mb-6 text-center">
                    <h1 className="text-2xl font-bold text-slate-900">
                        Forgot Password
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Recover access to your CODTrack account in two simple steps.
                    </p>
                </div>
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

                <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">

                    {/* Request OTP */}
                    <form
                        className="flex flex-col gap-3"
                        onSubmit={handleSendOTP}
                    >
                        <fieldset className="rounded-lg border border-slate-200 px-3 pb-3 pt-0">
                            <legend className="px-2 text-xs font-semibold text-violet-700">
                                Request OTP
                            </legend>

                            <div className="flex flex-col gap-3">

                                <p className="pt-1 text-xs leading-relaxed text-slate-500">
                                    Enter your registered email address.
                                    You will receive a one-time password (OTP)
                                    to verify your identity.
                                </p>

                                <div className="flex flex-col gap-1">
                                    <label
                                        htmlFor="otp-email"
                                        className="text-xs font-medium text-slate-600"
                                    >
                                        Email Address
                                    </label>

                                    <Input
                                        id="otp-email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        disabled={isForgoting}
                                        placeholder="Enter your email address"
                                        onChange={handleChange}
                                    />
                                </div>

                            </div>
                        </fieldset>

                        <Button
                            type="submit"
                            disabled={isForgoting}
                        >
                            {isForgoting ? "Sending..." : "Send OTP"}
                        </Button>
                    </form>
                    <form
                        className="flex flex-col gap-3"
                        onSubmit={handleResetPassword}
                    >
                        <fieldset className="rounded-lg border border-slate-200 px-3 pb-3 pt-0">
                            <legend className="px-2 text-xs font-semibold text-violet-700">
                                Reset Password
                            </legend>

                            <div className="flex flex-col gap-3">

                                <div className="flex flex-col gap-1">
                                    <label
                                        htmlFor="reset-email"
                                        className="text-xs font-medium text-slate-600"
                                    >
                                        Email Address
                                    </label>

                                    <Input
                                        id="reset-email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        disabled={isReseting}
                                        placeholder="Enter your email address"
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label
                                        htmlFor="otp"
                                        className="text-xs font-medium text-slate-600"
                                    >
                                        OTP Code
                                    </label>

                                    <Input
                                        id="otp"
                                        type="text"
                                        name="otp"
                                        value={formData.otp}
                                        disabled={isReseting}
                                        placeholder="Enter the OTP from your email"
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label
                                        htmlFor="new-password"
                                        className="text-xs font-medium text-slate-600"
                                    >
                                        New Password
                                    </label>

                                    <Input
                                        id="new-password"
                                        type="password"
                                        name="newPassword"
                                        value={formData.newPassword}
                                        disabled={isReseting}
                                        placeholder="Enter your new password"
                                        onChange={handleChange}
                                    />
                                </div>

                            </div>
                        </fieldset>

                        <Button
                            type="submit"
                            disabled={isReseting}
                        >
                            {isReseting ? "Resetting..." : "Reset Password"}
                        </Button>
                    </form>

                </div>
                <p className="mt-6 text-center text-xs text-slate-500">
                    Remember your password?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-violet-600 hover:text-violet-700"
                    >
                        Back to Sign In
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default ForgotPassword;
