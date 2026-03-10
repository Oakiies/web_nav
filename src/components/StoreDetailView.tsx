import { ChevronLeft, Phone, Search, Share2, X, Navigation } from 'lucide-react';
import React from 'react';
import { type Store } from '../utils/csvParser';

interface StoreDetailViewProps {
    selectedStore: Store;
    openSearch: () => void;
    resetToMap: () => void;
    handleStartRoute: () => void;
}

const StoreDetailView: React.FC<StoreDetailViewProps> = ({
    selectedStore,
    openSearch,
    resetToMap,
    handleStartRoute,
}) => {
    return (
        <div className="relative h-full w-full bg-slate-50">
            {/* Background Map - Reusing the SVG logic but full screen behind */}
            <div className="absolute inset-0 z-0">
                <svg viewBox="0 0 500 800" className="h-full w-full">
                    <defs>
                        <pattern
                            id="grid-detail"
                            width="40"
                            height="40"
                            patternUnits="userSpaceOnUse"
                        >
                            <path
                                d="M 40 0 L 0 0 0 40"
                                fill="none"
                                stroke="#e2e8f0"
                                strokeWidth="1"
                            />
                        </pattern>
                    </defs>
                    <rect width="500" height="800" fill="url(#grid-detail)" />

                    {/* Simplified Map Elements for Context */}
                    <rect x="50" y="100" width="120" height="80" fill="#ff9966" opacity="0.3" />
                    <rect x="80" y="400" width="180" height="150" fill="#ffcc99" opacity="0.3" />
                    <rect x="200" y="220" width="100" height="80" fill="#66cc99" opacity="0.3" />

                    {/* Active Store Marker */}
                    {/* We place a marker roughly where it might be (simulated for now based on store ID or random if real coords not passed) */}
                    {/*Ideally we should pass restaurantMarkers and find the one matching, but for this View we'll center a visual marker*/}
                    <foreignObject x="225" y="350" width="50" height="50">
                        <div className="flex h-full w-full items-center justify-center">
                            <div className="relative h-6 w-6 rounded-full bg-red-500 border-4 border-white shadow-lg pulsing-dot"></div>
                        </div>
                    </foreignObject>
                </svg>

                {/* Floating Labels (Decorative as per design) */}
                <div className="absolute top-[30%] left-[30%] opacity-60">
                    <div className="text-[10px] font-medium text-slate-500 text-center leading-tight">
                        Nearby: Burger King<br />G Floor
                    </div>
                </div>
            </div>

            {/* Top Bar */}
            <div className="absolute top-4 left-0 right-0 px-6 flex items-center justify-between z-10">
                <button
                    onClick={resetToMap}
                    className="w-10 h-10 glass rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform text-slate-600"
                >
                    <ChevronLeft className="h-6 w-6" />
                </button>

                <div className="flex-1 mx-4">
                    <button
                        onClick={openSearch}
                        className="glass h-10 px-4 w-full flex items-center rounded-full shadow-lg text-slate-400"
                    >
                        <Search className="h-4 w-4 mr-2" />
                        <span className="text-sm">Find stores...</span>
                    </button>
                </div>

                <button
                    onClick={resetToMap}
                    className="w-10 h-10 glass rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform text-slate-600"
                >
                    <X className="h-6 w-6" />
                </button>
            </div>

            {/* Floor Indicator */}
            <div className="absolute top-20 right-6 z-10">
                <div className="w-10 h-10 bg-slate-900 text-white rounded-lg flex items-center justify-center shadow-xl font-bold text-sm">
                    {selectedStore.floor.split(' ')[1] || 'G'}
                </div>
            </div>

            {/* Bottom Sheet */}
            <div className="absolute bottom-6 left-6 right-6 z-20">
                <div className="glass rounded-[2rem] p-6 shadow-2xl bg-white/80">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm overflow-hidden p-2">
                                {selectedStore.logoSrc ? (
                                    <img src={selectedStore.logoSrc} alt={selectedStore.name} className="w-full h-full object-contain" />
                                ) : (
                                    <span className="text-2xl">{selectedStore.logo}</span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <h2 className="text-xl font-bold font-sans tracking-tight text-slate-900">
                                    {selectedStore.name}
                                </h2>
                                <p className="text-sm text-slate-500">
                                    {selectedStore.floor}
                                </p>
                                <p className='text-slate-400 dark:text-slate-500 text-sm'>{selectedStore.category}</p>

                                <div className="flex items-center mt-1">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
                                    <p className="text-[11px] font-medium text-emerald-600">
                                        {selectedStore.hours || 'Open until 22:00'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 active:bg-slate-200 transition-colors">
                                <Phone className="h-5 w-5" />
                            </button>
                            <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 active:bg-slate-200 transition-colors">
                                <Share2 className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={handleStartRoute}
                        className="w-full h-16 bg-primary dark:bg-white text-white dark:text-black rounded-full font-bold text-xl tracking-tight flex items-center justify-center gap-2 transition-transform active:scale-[0.98] shadow-lg"
                    >
                        <Navigation className="h-5 w-5" />
                        เส้นทาง
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StoreDetailView;
