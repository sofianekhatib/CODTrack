import React from "react";

const Statistiques: React.FC = () => {
    return (
        <>
            <header className="pb-4 border-b border-gray-200/70 flex items-center justify-between gap-4">
                <h1 className="text-lg font-bold text-gray-900 shrink-0">Statistiques</h1>
                <div className="flex items-center gap-3 flex-1 justify-end">
                    <input
                        type="search"
                        placeholder="Search statistiques..."
                        className="w-full max-w-xs bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1 shrink-0">
                        <span>+</span> Add
                    </button>
                </div>
            </header>
            <div className="pt-6">
                <p className="text-sm text-gray-500">Statistiques content goes here.</p>
            </div>
        </>
    );
};

export default Statistiques;