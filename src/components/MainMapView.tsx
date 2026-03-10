import { MapPin, Search, X } from 'lucide-react';
import React from 'react';

type QuickAction = {
    label: string;
    icon: React.ElementType;
};

interface MainMapViewProps {
    routeTime: string;
    routeMeta: string;
    quickActions: QuickAction[];
    navGridDots: number[];
    restaurantMarkers: { x: number; y: number }[];
    mapGreenMarkers: { x: number; y: number }[];
    openSearch: () => void;
    openStoreDetail: () => void;
}

const MainMapView: React.FC<MainMapViewProps> = ({
    // routeTime,
    // routeMeta,
    quickActions,
    navGridDots,
    restaurantMarkers,
    mapGreenMarkers,
    openSearch,
    openStoreDetail,
}) => {
    return (
        <div className="relative h-full w-full overflow-hidden bg-gray-200">
            <div className="absolute inset-0">
                <svg viewBox="0 0 500 800" className="h-full w-full">
                    <defs>
                        <pattern
                            id="grid-main"
                            width="40"
                            height="40"
                            patternUnits="userSpaceOnUse"
                        >
                            <path
                                d="M 40 0 L 0 0 0 40"
                                fill="none"
                                stroke="#ddd"
                                strokeWidth="0.5"
                            />
                        </pattern>
                    </defs>
                    <rect width="500" height="800" fill="url(#grid-main)" />

                    <rect
                        x="50"
                        y="100"
                        width="120"
                        height="80"
                        fill="#ff9966"
                        opacity="0.7"
                    />
                    <text
                        x="110"
                        y="145"
                        textAnchor="middle"
                        className="text-lg font-bold"
                        fill="#fff"
                    >
                        Floor 2
                    </text>

                    <rect
                        x="80"
                        y="400"
                        width="180"
                        height="150"
                        fill="#ffcc99"
                        opacity="0.7"
                    />
                    <text
                        x="170"
                        y="440"
                        textAnchor="middle"
                        className="text-xl font-bold"
                        fill="#ff6600"
                    >
                        Canteen
                    </text>
                    <text
                        x="170"
                        y="520"
                        textAnchor="middle"
                        className="text-xl font-bold"
                        fill="#ff6600"
                    >
                        Canteen
                    </text>

                    <rect
                        x="200"
                        y="220"
                        width="100"
                        height="80"
                        fill="#66cc99"
                        opacity="0.7"
                    />
                    <text
                        x="250"
                        y="265"
                        textAnchor="middle"
                        className="text-lg font-bold"
                        fill="#fff"
                    >
                        Django
                    </text>

                    <rect
                        x="100"
                        y="280"
                        width="80"
                        height="60"
                        fill="#66cc99"
                        opacity="0.7"
                    />
                    <text
                        x="140"
                        y="315"
                        textAnchor="middle"
                        className="text-lg font-bold"
                        fill="#fff"
                    >
                        Stairs
                    </text>

                    <ellipse
                        cx="250"
                        cy="380"
                        rx="80"
                        ry="60"
                        fill="#9966ff"
                        opacity="0.7"
                    />
                    <text
                        x="250"
                        y="375"
                        textAnchor="middle"
                        className="text-lg font-bold"
                        fill="#fff"
                    >
                        Restroom
                    </text>
                    <ellipse
                        cx="300"
                        cy="480"
                        rx="80"
                        ry="60"
                        fill="#9966ff"
                        opacity="0.7"
                    />
                    <text
                        x="300"
                        y="485"
                        textAnchor="middle"
                        className="text-lg font-bold"
                        fill="#fff"
                    >
                        Restroom
                    </text>

                    <rect
                        x="280"
                        y="330"
                        width="100"
                        height="80"
                        fill="#999"
                        opacity="0.6"
                    />
                    <text
                        x="330"
                        y="375"
                        textAnchor="middle"
                        className="text-lg font-bold"
                        fill="#fff"
                    >
                        Utility
                    </text>

                    <rect
                        x="320"
                        y="520"
                        width="100"
                        height="80"
                        fill="#999"
                        opacity="0.6"
                    />
                    <text
                        x="370"
                        y="555"
                        textAnchor="middle"
                        className="text-base font-bold"
                        fill="#fff"
                    >
                        Storage
                    </text>
                    <text
                        x="370"
                        y="575"
                        textAnchor="middle"
                        className="text-base font-bold"
                        fill="#fff"
                    >
                        Storage
                    </text>

                    <circle cx="260" cy="180" r="15" fill="#ff4444" opacity="0.9" />
                    <circle cx="260" cy="180" r="8" fill="#fff" />

                    {restaurantMarkers.map((pos, i) => (
                        <g key={i}>
                            <circle
                                cx={pos.x}
                                cy={pos.y}
                                r="18"
                                fill="#ff6600"
                                opacity="0.9"
                            />
                            <rect
                                x={pos.x - 6}
                                y={pos.y - 4}
                                width="12"
                                height="8"
                                fill="#fff"
                                rx="1"
                            />
                        </g>
                    ))}

                    {mapGreenMarkers.map((pos, i) => (
                        <circle
                            key={i}
                            cx={pos.x}
                            cy={pos.y}
                            r="12"
                            fill="#22cc77"
                            opacity="0.9"
                        />
                    ))}
                </svg>

                {/* <div className="absolute bottom-32 left-1/2 -translate-x-1/2 transform rounded-full bg-white px-6 py-3 text-center shadow-lg">
                    <div className="text-2xl font-bold text-gray-800">{routeTime}</div>
                    <div className="text-xs text-gray-600">{routeMeta}</div>
                </div> */}
            </div>

            <div className="absolute right-4 top-1/2 z-20 flex -translate-y-1/2 transform flex-col gap-4 pointer-events-auto">
                {/* Floor Selector */}
                <div className="flex flex-col items-center gap-1 rounded-full border border-slate-100 bg-white/95 px-1.5 py-2 shadow-lg backdrop-blur">
                    <button className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
                        L3
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-sm font-semibold text-white shadow-md shadow-blue-500/30">
                        L2
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
                        L1
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
                        B1
                    </button>
                </div>

                {/* Map Controls (Removed) */}
                {/* 3D Toggle (Removed) */}
            </div>

            <div className="pointer-events-auto absolute left-4 right-4 top-4 z-20">
                <button
                    type="button"
                    onClick={openSearch}
                    className="flex w-full items-center gap-3 rounded-full bg-white px-4 py-3 shadow-lg"
                >
                    <Search className="h-5 w-5 text-gray-600" />
                    <span className="flex-1 text-left text-gray-600">
                        ค้นหาที่นี่ . . .
                    </span>
                    <X className="h-5 w-5 text-gray-400" />
                </button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 space-y-3 px-4 pb-4">
                <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                    {quickActions.map((action) => (
                        <button
                            key={action.label}
                            type="button"
                            className="flex flex-shrink-0 items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-sm font-medium text-gray-800 shadow"
                        >
                            <action.icon className="h-4 w-4" />
                            <span>{action.label}</span>
                        </button>
                    ))}
                </div>

                <div className="rounded-[28px] bg-white/95 px-6 py-4 text-gray-800 shadow-lg backdrop-blur">
                    <div className="grid grid-cols-3 gap-6 text-center">
                        <button type="button" className="flex flex-col items-center gap-2">
                            <MapPin className="h-6 w-6" />
                            <span className="text-sm font-semibold">แผนที่</span>
                        </button>
                        <button
                            type="button"
                            className="flex flex-col items-center gap-2 text-gray-600"
                            onClick={openSearch}
                        >
                            <div className="grid h-7 w-7 grid-cols-3 gap-1">
                                {navGridDots.map((dot) => (
                                    <div
                                        key={dot}
                                        className="h-1.5 w-1.5 rounded-full bg-current"
                                    ></div>
                                ))}
                            </div>
                            <span className="text-sm font-semibold">หมวดหมู่</span>
                        </button>
                        <button
                            type="button"
                            className="flex flex-col items-center gap-2 text-gray-600"
                            onClick={openStoreDetail}
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                                />
                            </svg>
                            <span className="text-sm font-semibold">แผนที่ AR</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainMapView;
