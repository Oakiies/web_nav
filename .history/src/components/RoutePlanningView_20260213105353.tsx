import { ArrowUpDown, ChevronLeft, MapPin, Navigation, X } from 'lucide-react';
import React from 'react';
import { type Store } from '../utils/csvParser';

export type SearchContext = 'map' | 'route-origin' | 'route-destination';

interface RoutePlanningViewProps {
    origin: string;
    destination: string;
    routeDestinationStore: Store | null;
    routeTime: string;
    routeMeta: string;
    openSearch: (ctx: SearchContext) => void;
    swapRoutePoints: () => void;
    handleConfirmRoute: () => void;
    backToStore: () => void;
    resetToMap: () => void;
}

const RoutePlanningView: React.FC<RoutePlanningViewProps> = ({
    origin,
    destination,
    routeDestinationStore,
    routeTime,
    routeMeta,
    openSearch,
    swapRoutePoints,
    handleConfirmRoute,
    backToStore,
    resetToMap,
}) => {
    return (
        <div className="flex h-full flex-col bg-slate-50 relative overflow-hidden">
            {/* Top Controls */}
            <div className="absolute top-6 left-6 right-6 z-20 flex justify-between items-center">
                <button
                    onClick={backToStore}
                    className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-lg text-slate-700 transition-transform active:scale-95"
                >
                    <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                    onClick={resetToMap}
                    className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-lg text-slate-700 transition-transform active:scale-95"
                >
                    <X className="h-6 w-6" />
                </button>
            </div>

            {/* Input Card */}
            <div className="absolute top-24 left-4 right-4 z-10">
                <div className="bg-white p-5 rounded-3xl custom-shadow flex items-center gap-4 border border-slate-100">
                    <div className="flex flex-col items-center gap-1">
                        <div className="w-3 h-3 rounded-full border-2 border-slate-300"></div>
                        <div className="w-0.5 h-10 bg-slate-100 rounded-full"></div>
                        <MapPin className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1 space-y-3">
                        <div className="relative">
                            <button
                                onClick={() => openSearch('route-origin')}
                                className="w-full text-left bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-medium text-slate-800 focus:ring-0 truncate"
                            >
                                {origin || 'Your Location'}
                            </button>
                        </div>
                        <div className="relative">
                            <button
                                onClick={() => openSearch('route-destination')}
                                className="w-full text-left bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-medium text-slate-800 focus:ring-0 truncate"
                            >
                                {destination || routeDestinationStore?.name || 'Select Destination'}
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center">
                        <button
                            onClick={swapRoutePoints}
                            className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors"
                        >
                            <ArrowUpDown className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Map Background Area */}
            <div className="flex-1 bg-slate-100 relative overflow-hidden">
                <div className="absolute inset-0 opacity-40 pointer-events-none">
                    <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-orange-100 rounded-lg rotate-12"></div>
                    <div className="absolute top-1/3 right-0 w-48 h-48 bg-purple-100 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-1/4 left-10 w-32 h-64 bg-slate-200 rounded-full rotate-45"></div>
                </div>
                <svg className="absolute inset-0 w-full h-full" fill="none" viewBox="0 0 400 800" xmlns="http://www.w3.org/2000/svg">
                    <path className="text-blue-600 opacity-60" d="M150 450 Q 200 400 250 500 T 300 420" stroke="currentColor" strokeDasharray="8 8" strokeWidth="4"></path>
                    <circle className="fill-blue-600" cx="150" cy="450" r="6"></circle>
                    <circle className="fill-blue-600" cx="300" cy="420" r="8"></circle>
                </svg>
            </div>

            {/* Bottom Sheet Summary */}
            {/* Bottom Sheet Summary - more compact */}
            <div className="bg-white rounded-t-[2.5rem] shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.1)] p-6 pt-5 flex flex-col gap-4 z-20">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                        {routeTime.split(' ')[0]} <span className="text-2xl font-bold">{routeTime.split(' ')[1] || 'min'}</span>
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm">
                        {routeMeta}
                    </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                            <Navigation className="h-3 w-3 text-slate-400" />
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ตำเเหน่งเริ่มต้น</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Destination</span>
                    </div>
                    <div className="flex justify-between items-end">
                        <h3 className="text-base font-bold text-slate-800 truncate max-w-[40%]">{origin || 'My Location'}</h3>
                        <h3 className="text-base font-extrabold text-slate-900 truncate max-w-[50%]">{destination || routeDestinationStore?.name || 'Destination'}</h3>
                    </div>
                </div>

                <div className="flex gap-3 pb-2">
                    <button
                        onClick={resetToMap}
                        className="flex-1 py-3.5 rounded-xl border-2 border-slate-200 text-slate-700 font-bold text-base hover:bg-slate-50 transition-all active:scale-95"
                    >
                        ยกเลิก
                    </button>
                    <button
                        onClick={handleConfirmRoute}
                        className="flex-[1.2] py-3.5 rounded-xl bg-blue-600 text-white font-bold text-base shadow-lg shadow-blue-600/30 hover:brightness-110 transition-all active:scale-95"
                    >
                        ยืนยัน
                    </button>
                </div>
                <div className="w-20 h-1 bg-slate-200 rounded-full mx-auto -mb-2 opacity-50"></div>
            </div>
        </div>
    );
};

export default RoutePlanningView;
