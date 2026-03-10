import { Camera, Map as MapIcon, MapPin, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { type Store } from '../utils/csvParser';

export type ViewMode = 'map' | 'split' | 'ar';

interface NavigationViewProps {
    arViewMode: ViewMode;
    setArViewMode: (mode: ViewMode) => void;
    showModeMenu: boolean;
    toggleModeMenu: () => void;
    resetToMap: () => void;
    routeDestinationStore: Store | null;
    routeTime: string;
    routeMeta: string;
    destination: string;
    navigationGreenMarkers: { x: number; y: number }[];
    cameraActive: boolean;
    cameraVideoRef: React.RefObject<HTMLVideoElement | null>;
}

const NavigationView: React.FC<NavigationViewProps> = ({
    arViewMode,
    setArViewMode,
    showModeMenu,
    toggleModeMenu,
    resetToMap,
    routeDestinationStore,
    routeTime,
    routeMeta,
    destination,
    navigationGreenMarkers,
    cameraActive,
    cameraVideoRef,
}) => {
    const [splitCameraRatio, setSplitCameraRatio] = useState(0.5);
    const splitContainerRef = useRef<HTMLDivElement>(null);

    const updateSplitHeight = (y: number) => {
        if (!splitContainerRef.current) return;
        const rect = splitContainerRef.current.getBoundingClientRect();
        const ratio = (y - rect.top) / rect.height;
        setSplitCameraRatio(Math.min(0.9, Math.max(0.2, ratio)));
    };

    const startSplitDrag = (event: React.PointerEvent) => {
        // Prevent default touch actions while dragging
        event.preventDefault();
        updateSplitHeight(event.clientY);

        const move = (e: PointerEvent) => updateSplitHeight(e.clientY);
        const up = () => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', up);
        };

        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
    };

    return (
        <div
            className="relative flex h-full flex-col overflow-hidden bg-slate-900 text-white"
            ref={splitContainerRef}
        >
            {/* AR camera region */}
            <div
                className={`relative w-full bg-black ${arViewMode === 'ar'
                    ? 'h-full'
                    : arViewMode === 'map'
                        ? 'hidden'
                        : ''
                    }`}
                style={
                    arViewMode === 'split'
                        ? { height: `${splitCameraRatio * 100}%` }
                        : undefined
                }
            >
                {cameraActive ? (
                    <video
                        ref={cameraVideoRef}
                        autoPlay
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                    ></video>
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-slate-700 to-slate-900 text-white/70">
                        <div className="text-center">
                            <Camera className="mx-auto mb-2 h-10 w-10 opacity-60" />
                            <p className="text-sm">Camera unavailable</p>
                        </div>
                    </div>
                )}

                {/* AR overlays */}
                <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/70 to-transparent p-4">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={resetToMap}
                            className="rounded-full bg-white/20 p-2 backdrop-blur"
                        >
                            <X className="h-6 w-6 text-white" />
                        </button>
                        <div className="text-center text-white">
                            <div className="text-sm opacity-80">Direction</div>
                            <div className="text-lg font-bold">↑ Go Straight</div>
                        </div>
                        <button
                            onClick={toggleModeMenu}
                            className="rounded-full bg-white/20 p-2 backdrop-blur"
                        >
                            <MapIcon className="h-6 w-6 text-white" />
                        </button>
                    </div>

                    {showModeMenu && (
                        <div className="absolute right-4 top-16 z-50 overflow-hidden rounded-2xl bg-white/95 text-slate-800 shadow-2xl backdrop-blur-lg">
                            <div className="p-2 min-w-[180px]">
                                <button
                                    className={`w-full rounded-xl px-4 py-3 text-left font-semibold transition ${arViewMode === 'ar'
                                        ? 'bg-blue-500 text-white'
                                        : 'hover:bg-gray-100'
                                        }`}
                                    onClick={() => setArViewMode('ar')}
                                >
                                    <div className="flex items-center gap-3">
                                        <Camera className="h-5 w-5" />
                                        <span>AR Only</span>
                                    </div>
                                </button>
                                <button
                                    className={`mt-1 w-full rounded-xl px-4 py-3 text-left font-semibold transition ${arViewMode === 'split'
                                        ? 'bg-blue-500 text-white'
                                        : 'hover:bg-gray-100'
                                        }`}
                                    onClick={() => setArViewMode('split')}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="h-5 w-5 rounded border-2 border-current">
                                            <div className="h-1/2 border-b-2 border-current"></div>
                                        </div>
                                        <span>Split View</span>
                                    </div>
                                </button>
                                <button
                                    className={`mt-1 w-full rounded-xl px-4 py-3 text-left font-semibold transition ${arViewMode === 'map'
                                        ? 'bg-blue-500 text-white'
                                        : 'hover:bg-gray-100'
                                        }`}
                                    onClick={() => setArViewMode('map')}
                                >
                                    <div className="flex items-center gap-3">
                                        <MapPin className="h-5 w-5" />
                                        <span>Map Only</span>
                                    </div>
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="absolute top-24 left-1/2 -translate-x-1/2 text-4xl text-blue-400">
                    ◀◀◀
                </div>
                <div className="absolute bottom-[clamp(96px,22vh,140px)] left-0 right-0 flex items-end justify-center gap-2">
                    {Array(6)
                        .fill(0)
                        .map((_, i) => (
                            <div
                                key={i}
                                className="rounded-full bg-blue-500 shadow-lg"
                                style={{
                                    width: `${60 - i * 6}px`,
                                    height: `${20 - i * 2}px`,
                                    opacity: 1 - i * 0.12,
                                }}
                            ></div>
                        ))}
                </div>

                {arViewMode === 'split' && (
                    <div
                        className="h-3 w-full cursor-row-resize bg-white/10"
                        onPointerDown={startSplitDrag}
                        style={{ position: 'absolute', bottom: '-6px', left: 0 }}
                    ></div>
                )}
            </div>

            {/* Map region */}
            <div
                className={`relative w-full bg-gray-100 ${arViewMode === 'map'
                    ? 'h-full'
                    : arViewMode === 'ar'
                        ? 'hidden'
                        : ''
                    }`}
                style={
                    arViewMode === 'split'
                        ? { height: `${100 - splitCameraRatio * 100}%` }
                        : undefined
                }
            >
                {arViewMode === 'map' && (
                    <div className="absolute top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/70 to-transparent p-4">
                        <div className="flex items-center justify-between">
                            <button
                                onClick={resetToMap}
                                className="rounded-full bg-white/20 p-2 backdrop-blur"
                            >
                                <X className="h-6 w-6 text-white" />
                            </button>
                            <div className="rounded-2xl bg-white/90 px-6 py-3 text-slate-900 shadow-lg">
                                <div className="flex items-center gap-3">
                                    <div className="text-3xl">↑</div>
                                    <div>
                                        <div className="text-sm text-gray-600">Next Direction</div>
                                        <div className="text-lg font-bold text-gray-900">
                                            Go Straight 30m
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={toggleModeMenu}
                                className="rounded-full bg-white/20 p-2 backdrop-blur"
                            >
                                <MapIcon className="h-6 w-6 text-white" />
                            </button>
                        </div>
                        {showModeMenu && (
                            <div className="absolute right-4 top-16 z-50 overflow-hidden rounded-2xl bg-white/95 text-slate-800 shadow-2xl backdrop-blur-lg">
                                <div className="p-2 min-w-[180px]">
                                    <button
                                        className="w-full rounded-xl px-4 py-3 text-left font-semibold transition hover:bg-gray-100"
                                        onClick={() => setArViewMode('ar')}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Camera className="h-5 w-5" />
                                            <span>AR Only</span>
                                        </div>
                                    </button>
                                    <button
                                        className="mt-1 w-full rounded-xl px-4 py-3 text-left font-semibold transition hover:bg-gray-100"
                                        onClick={() => setArViewMode('split')}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="h-5 w-5 rounded border-2 border-current">
                                                <div className="h-1/2 border-b-2 border-current"></div>
                                            </div>
                                            <span>Split View</span>
                                        </div>
                                    </button>
                                    <button
                                        className="mt-1 w-full rounded-xl px-4 py-3 text-left font-semibold transition bg-blue-500 text-white"
                                        onClick={() => setArViewMode('map')}
                                    >
                                        <div className="flex items-center gap-3">
                                            <MapPin className="h-5 w-5" />
                                            <span>Map Only</span>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <svg viewBox="0 0 500 800" className="h-full w-full">
                    <defs>
                        <pattern
                            id="nav-map-grid-main"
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
                    <rect width="500" height="800" fill="url(#nav-map-grid-main)" />

                    <rect
                        x="50"
                        y="100"
                        width="120"
                        height="80"
                        fill="#ff9966"
                        opacity="0.7"
                    />
                    <rect
                        x="80"
                        y="400"
                        width="180"
                        height="150"
                        fill="#ffcc99"
                        opacity="0.7"
                    />
                    <rect
                        x="200"
                        y="220"
                        width="100"
                        height="80"
                        fill="#66cc99"
                        opacity="0.7"
                    />
                    <rect
                        x="100"
                        y="280"
                        width="80"
                        height="60"
                        fill="#66cc99"
                        opacity="0.7"
                    />
                    <ellipse
                        cx="250"
                        cy="380"
                        rx="80"
                        ry="60"
                        fill="#9966ff"
                        opacity="0.7"
                    />
                    <ellipse
                        cx="300"
                        cy="480"
                        rx="80"
                        ry="60"
                        fill="#9966ff"
                        opacity="0.7"
                    />
                    <rect
                        x="280"
                        y="330"
                        width="100"
                        height="80"
                        fill="#999"
                        opacity="0.6"
                    />
                    <rect
                        x="320"
                        y="520"
                        width="100"
                        height="80"
                        fill="#999"
                        opacity="0.6"
                    />

                    {routeDestinationStore && (
                        <>
                            <line
                                x1="100"
                                y1="650"
                                x2="250"
                                y2="380"
                                stroke="#3b82f6"
                                strokeWidth="4"
                                strokeDasharray="10 5"
                                opacity="0.8"
                            />
                            <circle cx="100" cy="650" r="12" fill="#3b82f6" />
                        </>
                    )}

                    {navigationGreenMarkers.map((pos, i) => (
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

                {arViewMode !== 'map' && (
                    <div className="absolute bottom-4 left-4 right-4 z-10">
                        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-xl">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="text-3xl">
                                        {routeDestinationStore?.logo || '📍'}
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900">
                                            {routeDestinationStore?.name ||
                                                destination ||
                                                'ปลายทาง'}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            {routeDestinationStore?.floor || 'ชั้น'}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xl font-bold text-blue-600">
                                        {routeTime}
                                    </div>
                                    <div className="text-sm text-gray-600">{routeMeta}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {arViewMode === 'map' && (
                    <div className="absolute bottom-4 left-1/2 z-50 -translate-x-1/2 pointer-events-auto">
                        <div className="flex gap-1 rounded-full bg-black/60 p-1 backdrop-blur">
                            <button
                                className="rounded-full px-4 py-2 text-sm font-semibold text-white hover:bg-white/20"
                                onClick={() => setArViewMode('ar')}
                            >
                                AR Only
                            </button>
                            <button
                                className="rounded-full px-4 py-2 text-sm font-semibold text-white hover:bg-white/20"
                                onClick={() => setArViewMode('split')}
                            >
                                Split
                            </button>
                            <button
                                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black"
                                onClick={() => setArViewMode('map')}
                            >
                                Map Only
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Persistent bottom info */}
            <div className="absolute bottom-0 left-0 right-0 z-30 p-4">
                <div className="rounded-2xl border border-gray-200 bg-white p-4 text-slate-900 shadow-xl">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="text-3xl">
                                {routeDestinationStore?.logo || '📍'}
                            </div>
                            <div>
                                <div className="font-bold text-gray-900">
                                    {routeDestinationStore?.name || destination || 'ปลายทาง'}
                                </div>
                                <div className="text-sm text-gray-600">
                                    {routeDestinationStore?.floor || 'ชั้น'}
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold text-blue-600">
                                {routeTime}
                            </div>
                            <div className="text-sm text-gray-600">{routeMeta}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NavigationView;
