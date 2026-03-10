<script lang="ts">
import { Camera, Map as MapIcon, MapPin, Navigation, X } from 'lucide-svelte';

type ViewMode = 'map' | 'split' | 'ar';
type Store = {
	name: string;
	floor: string;
	logo?: string;
	logoSrc?: string;
};

export let arViewMode: ViewMode | string = 'split';
	export let showModeMenu = false;
	export let toggleModeMenu: () => void;
export let setArViewMode: (mode: ViewMode) => void;
	export let resetToMap: () => void;
	export let routeDestinationStore: Store | null = null;
export let routeTime: string;
export let routeMeta: string;
export let destination = '';
export let navigationGreenMarkers: { x: number; y: number }[] = [];
export let cameraActive = false;
export let cameraVideo: HTMLVideoElement | null = null;
let splitCameraRatio = 0.5;
let splitContainer: HTMLDivElement | null = null;

function updateSplitHeight(y: number) {
	if (!splitContainer) return;
	const rect = splitContainer.getBoundingClientRect();
	const ratio = (y - rect.top) / rect.height;
	splitCameraRatio = Math.min(0.9, Math.max(0.2, ratio));
}

function startSplitDrag(event: PointerEvent) {
	updateSplitHeight(event.clientY);
	const move = (e: PointerEvent) => updateSplitHeight(e.clientY);
	const up = () => {
		window.removeEventListener('pointermove', move);
		window.removeEventListener('pointerup', up);
	};
	window.addEventListener('pointermove', move);
	window.addEventListener('pointerup', up);
}
</script>

<div class="relative flex h-full flex-col overflow-hidden bg-slate-900 text-white" bind:this={splitContainer}>
	<!-- AR camera region -->
	<div
		class={`relative w-full bg-black ${arViewMode === 'ar' ? 'h-full' : arViewMode === 'map' ? 'hidden' : ''}`}
		style={arViewMode === 'split' ? `height:${splitCameraRatio * 100}%` : undefined}
	>
		{#if cameraActive}
			<video bind:this={cameraVideo} autoplay muted playsinline class="h-full w-full object-cover"></video>
		{:else}
			<div class="flex h-full w-full items-center justify-center bg-gradient-to-b from-slate-700 to-slate-900 text-white/70">
				<div class="text-center">
					<Camera class="mx-auto mb-2 h-10 w-10 opacity-60" />
					<p class="text-sm">Camera unavailable</p>
				</div>
			</div>
		{/if}

		<!-- AR overlays -->
		<div class="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/70 to-transparent p-4">
			<div class="flex items-center justify-between">
				<button on:click={resetToMap} class="rounded-full bg-white/20 p-2 backdrop-blur">
					<X class="h-6 w-6 text-white" />
				</button>
				<div class="text-center text-white">
					<div class="text-sm opacity-80">Direction</div>
					<div class="text-lg font-bold">↑ Go Straight</div>
				</div>
				<button on:click={toggleModeMenu} class="rounded-full bg-white/20 p-2 backdrop-blur">
					<MapIcon class="h-6 w-6 text-white" />
				</button>
			</div>

			{#if showModeMenu}
				<div class="absolute right-4 top-16 z-50 overflow-hidden rounded-2xl bg-white/95 text-slate-800 shadow-2xl backdrop-blur-lg">
					<div class="p-2 min-w-[180px]">
						<button
							class={`w-full rounded-xl px-4 py-3 text-left font-semibold transition ${arViewMode === 'ar' ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'}`}
							on:click={() => setArViewMode('ar')}
						>
							<div class="flex items-center gap-3">
								<Camera class="h-5 w-5" />
								<span>AR Only</span>
							</div>
						</button>
						<button
							class={`mt-1 w-full rounded-xl px-4 py-3 text-left font-semibold transition ${arViewMode === 'split' ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'}`}
							on:click={() => setArViewMode('split')}
						>
							<div class="flex items-center gap-3">
								<div class="h-5 w-5 rounded border-2 border-current">
									<div class="h-1/2 border-b-2 border-current"></div>
								</div>
								<span>Split View</span>
							</div>
						</button>
						<button
							class={`mt-1 w-full rounded-xl px-4 py-3 text-left font-semibold transition ${arViewMode === 'map' ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'}`}
							on:click={() => setArViewMode('map')}
						>
							<div class="flex items-center gap-3">
								<MapPin class="h-5 w-5" />
								<span>Map Only</span>
							</div>
						</button>
					</div>
				</div>
			{/if}
		</div>

		<div class="absolute top-24 left-1/2 -translate-x-1/2 text-4xl text-blue-400">◀◀◀</div>
		<div class="absolute bottom-[clamp(96px,22vh,140px)] left-0 right-0 flex items-end justify-center gap-2">
			{#each Array(6) as _, i}
				<div class="rounded-full bg-blue-500 shadow-lg" style={`width:${60 - i * 6}px;height:${20 - i * 2}px;opacity:${1 - i * 0.12};`}></div>
			{/each}
		</div>

		{#if arViewMode === 'split'}
			<div
				class="h-3 w-full cursor-row-resize bg-white/10"
				on:pointerdown={startSplitDrag}
				style="position:absolute; bottom:-6px; left:0;"
			></div>
		{/if}
	</div>

	<!-- Map region -->
	<div
		class={`relative w-full bg-gray-100 ${arViewMode === 'map' ? 'h-full' : arViewMode === 'ar' ? 'hidden' : ''}`}
		style={arViewMode === 'split' ? `height:${100 - splitCameraRatio * 100}%` : undefined}
	>
		{#if arViewMode === 'map'}
			<div class="absolute top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/70 to-transparent p-4">
				<div class="flex items-center justify-between">
					<button on:click={resetToMap} class="rounded-full bg-white/20 p-2 backdrop-blur">
						<X class="h-6 w-6 text-white" />
					</button>
					<div class="rounded-2xl bg-white/90 px-6 py-3 text-slate-900 shadow-lg">
						<div class="flex items-center gap-3">
							<div class="text-3xl">↑</div>
							<div>
								<div class="text-sm text-gray-600">Next Direction</div>
								<div class="text-lg font-bold text-gray-900">Go Straight 30m</div>
							</div>
						</div>
					</div>
					<button on:click={toggleModeMenu} class="rounded-full bg-white/20 p-2 backdrop-blur">
						<MapIcon class="h-6 w-6 text-white" />
					</button>
				</div>
				{#if showModeMenu}
					<div class="absolute right-4 top-16 z-50 overflow-hidden rounded-2xl bg-white/95 text-slate-800 shadow-2xl backdrop-blur-lg">
						<div class="p-2 min-w-[180px]">
							<button
								class={`w-full rounded-xl px-4 py-3 text-left font-semibold transition ${(arViewMode as ViewMode) === 'ar' ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'}`}
								on:click={() => setArViewMode('ar')}
							>
								<div class="flex items-center gap-3">
									<Camera class="h-5 w-5" />
									<span>AR Only</span>
								</div>
							</button>
							<button
								class={`mt-1 w-full rounded-xl px-4 py-3 text-left font-semibold transition ${(arViewMode as ViewMode) === 'split' ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'}`}
								on:click={() => setArViewMode('split')}
							>
								<div class="flex items-center gap-3">
									<div class="h-5 w-5 rounded border-2 border-current">
										<div class="h-1/2 border-b-2 border-current"></div>
									</div>
									<span>Split View</span>
								</div>
							</button>
							<button
								class={`mt-1 w-full rounded-xl px-4 py-3 text-left font-semibold transition ${(arViewMode as ViewMode) === 'map' ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'}`}
								on:click={() => setArViewMode('map')}
							>
								<div class="flex items-center gap-3">
									<MapPin class="h-5 w-5" />
									<span>Map Only</span>
								</div>
							</button>
						</div>
					</div>
				{/if}
			</div>
		{/if}

		<svg viewBox="0 0 500 800" class="h-full w-full">
			<defs>
				<pattern id="nav-map-grid-main" width="40" height="40" patternUnits="userSpaceOnUse">
					<path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ddd" stroke-width="0.5" />
				</pattern>
			</defs>
			<rect width="500" height="800" fill="url(#nav-map-grid-main)" />

			<rect x="50" y="100" width="120" height="80" fill="#ff9966" opacity="0.7" />
			<rect x="80" y="400" width="180" height="150" fill="#ffcc99" opacity="0.7" />
			<rect x="200" y="220" width="100" height="80" fill="#66cc99" opacity="0.7" />
			<rect x="100" y="280" width="80" height="60" fill="#66cc99" opacity="0.7" />
			<ellipse cx="250" cy="380" rx="80" ry="60" fill="#9966ff" opacity="0.7" />
			<ellipse cx="300" cy="480" rx="80" ry="60" fill="#9966ff" opacity="0.7" />
			<rect x="280" y="330" width="100" height="80" fill="#999" opacity="0.6" />
			<rect x="320" y="520" width="100" height="80" fill="#999" opacity="0.6" />

			{#if routeDestinationStore}
				<line x1="100" y1="650" x2="250" y2="380" stroke="#3b82f6" stroke-width="4" stroke-dasharray="10 5" opacity="0.8" />
				<circle cx="100" cy="650" r="12" fill="#3b82f6" />
			{/if}

			{#each navigationGreenMarkers as pos, i (i)}
				<circle cx={pos.x} cy={pos.y} r="12" fill="#22cc77" opacity="0.9" />
			{/each}
		</svg>

		{#if arViewMode !== 'map'}
			<div class="absolute bottom-4 left-4 right-4 z-10">
				<div class="rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-xl">
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-3">
							<div class="text-3xl">{routeDestinationStore?.logo || '📍'}</div>
							<div>
								<div class="font-bold text-gray-900">{routeDestinationStore?.name || destination || 'ปลายทาง'}</div>
								<div class="text-sm text-gray-600">{routeDestinationStore?.floor || 'ชั้น'}</div>
							</div>
						</div>
						<div class="text-right">
							<div class="text-xl font-bold text-blue-600">{routeTime}</div>
							<div class="text-sm text-gray-600">{routeMeta}</div>
						</div>
					</div>
				</div>
			</div>
		{/if}

		{#if arViewMode === 'map'}
			<div class="absolute bottom-4 left-1/2 z-50 -translate-x-1/2 pointer-events-auto">
				<div class="flex gap-1 rounded-full bg-black/60 p-1 backdrop-blur">
					<button class="rounded-full px-4 py-2 text-sm font-semibold text-white hover:bg-white/20" on:click={() => setArViewMode('ar')}>AR Only</button>
					<button class="rounded-full px-4 py-2 text-sm font-semibold text-white hover:bg-white/20" on:click={() => setArViewMode('split')}>Split</button>
					<button class="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black" on:click={() => setArViewMode('map')}>Map Only</button>
				</div>
			</div>
		{/if}
	</div>

	<!-- Persistent bottom info -->
	<div class="absolute bottom-0 left-0 right-0 z-30 p-4">
		<div class="rounded-2xl border border-gray-200 bg-white p-4 text-slate-900 shadow-xl">
			<div class="flex items-center justify-between">
				<div class="flex items-center gap-3">
					<div class="text-3xl">{routeDestinationStore?.logo || '📍'}</div>
					<div>
						<div class="font-bold text-gray-900">{routeDestinationStore?.name || destination || 'ปลายทาง'}</div>
						<div class="text-sm text-gray-600">{routeDestinationStore?.floor || 'ชั้น'}</div>
					</div>
				</div>
				<div class="text-right">
					<div class="text-xl font-bold text-blue-600">{routeTime}</div>
					<div class="text-sm text-gray-600">{routeMeta}</div>
				</div>
			</div>
		</div>
	</div>
</div>
