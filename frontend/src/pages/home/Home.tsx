import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/icons/logo-removebg.png";
import heroImage from "../../assets/images/dashboard.jpeg";
import { Check, Package, Zap, Truck } from "lucide-react";

const Home: React.FC = () => {
    const navigate = useNavigate();

    const features = [
        {
            title: "Real-time tracking",
            desc: "Follow every shipment live and know exactly where each order stands.",
            icon: Package,
        },
        {
            title: "Order management",
            desc: "Create, edit and organize your COD orders from a single dashboard.",
            icon: Zap,
        },
        {
            title: "Reliable deliveries",
            desc: "Reduce failed deliveries and improve customer satisfaction.",
            icon: Truck,
        },
    ];

    const perks = [
        "Real-time tracking",
        "Easy order management",
        "Reliable deliveries",
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
                    <img src={logo} alt="CODTrack" className="h-10 w-auto cursor-pointer" />
                    <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
                        <a href="#features" className="cursor-pointer">Features</a>
                        <a href="#how" className="cursor-pointer">How it works</a>
                        <a href="#pricing" className="cursor-pointer">Pricing</a>
                    </nav>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate("/login")}
                            className="cursor-pointer text-sm font-medium text-slate-600"
                        >
                            Sign in
                        </button>
                        <button
                            onClick={() => navigate("/register")}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-violet-200"
                        >
                            Get started
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative overflow-hidden">
                <div className="pointer-events-none absolute -top-24 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-200/50 via-blue-200/40 to-transparent blur-3xl" />
                <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-violet-300/20 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 py-6 md:px-12 lg:grid-cols-2 lg:py-10">
                    <section className="flex flex-col justify-center">
                        <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                            New · Smart COD management
                        </span>

                        <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl xl:text-6xl">
                            Track Every{" "}
                            <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                                Delivery.
                            </span>
                            <br />
                            Stay in Control.
                        </h1>

                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-500">
                            Manage your Cash on Delivery orders effortlessly. Track shipments in real time,
                            monitor delivery progress, and keep everything under control with CODTrack.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            {perks.map((perk) => (
                                <span
                                    key={perk}
                                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200"
                                >
                                    <Check className="h-4 w-4 text-violet-600" />
                                    {perk}
                                </span>
                            ))}
                        </div>

                        <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
                            <div className="flex -space-x-2">
                                <span className="h-8 w-8 rounded-full bg-violet-200 ring-2 ring-white" />
                                <span className="h-8 w-8 rounded-full bg-blue-200 ring-2 ring-white" />
                                <span className="h-8 w-8 rounded-full bg-emerald-200 ring-2 ring-white" />
                            </div>
                            <p>
                                Trusted by <span className="font-semibold text-slate-700">2,000+</span> e-commerce
                                businesses
                            </p>
                        </div>
                    </section>

                    <section className="w-full max-w-xl mx-auto">
                        <div className="relative">
                            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-violet-200/40 to-blue-200/40 blur-2xl" />
                            <img
                                src={heroImage}
                                alt="CODTrack dashboard preview"
                                className="relative w-full rounded-2xl border border-slate-100 shadow-xl shadow-violet-100/60"
                            />
                        </div>
                    </section>
                </div>
            </main>

            <section id="features" className="mx-auto max-w-7xl px-6 pb-20 md:px-12">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {features.map((f) => {
                        const Icon = f.icon;
                        return (
                            <div
                                key={f.title}
                                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                            >
                                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50">
                                    <Icon className="h-5 w-5 text-violet-600" />
                                </div>
                                <h3 className="text-base font-semibold text-slate-900">{f.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            <footer className="border-t border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-slate-400 md:flex-row md:px-12">
                    <p>© {new Date().getFullYear()} CODTrack. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="cursor-pointer">Privacy</a>
                        <a href="#" className="cursor-pointer">Terms</a>
                        <a href="#" className="cursor-pointer">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;