import React from "react";
import Register from "../auth/Register";
const Home: React.FC = () => {
    return (
        <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-violet-50 flex flex-col">
            <main className="flex-1 min-h-0 px-6 md:px-12 pb-6 flex items-center">
                <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <section className="hidden lg:flex flex-col justify-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 text-violet-700 text-sm font-medium mb-6 w-fit">
                            <span className="w-2 h-2 rounded-full bg-violet-600"></span>
                            Simplify your COD deliveries
                        </div>
                        <h1 className="text-5xl xl:text-6xl font-extrabold text-slate-900 leading-tight">
                            Track Every
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600">
                                Delivery.
                            </span>
                            Stay in Control.
                        </h1>
                        <p className="mt-6 max-w-lg text-lg text-slate-500 leading-relaxed">
                            Manage your Cash on Delivery orders effortlessly.
                            Track shipments in real time, monitor delivery
                            progress, and keep everything under control
                            with CODTrack.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">
                            <span>✓ Real-time tracking</span>
                            <span>✓ Easy order management</span>
                            <span>✓ Reliable deliveries</span>
                        </div>
                    </section>
                    <section className="w-full max-w-xl mx-auto">
                        <div className="bg-white rounded-2xl shadow-lg shadow-violet-100/70 border border-slate-100 px-5 py-3 sm:px-6">
                            <div className="mb-2">
                                <h2 className="text-lg font-bold text-slate-900">Create your account</h2>
                                <p className="mt-0.5 text-xs text-slate-500">Get started with CODTrack today.</p>
                            </div>
                            <Register />
                            <p className="mt-2 text-center text-[10px] text-slate-400">
                                © {new Date().getFullYear()} CODTrack. All rights reserved.
                            </p>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};
export default Home;