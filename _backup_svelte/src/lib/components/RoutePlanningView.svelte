<script lang="ts">
	import { ChevronLeft, MapPin, X } from 'lucide-svelte';

	type Store = {
		name: string;
		floor: string;
		logo?: string;
		logoSrc?: string;
	};

	export let origin: string;
	export let destination: string;
	export let routeDestinationStore: Store | null;
	export let routeTime: string;
	export let routeMeta: string;
	export let openSearch: (ctx: 'route-origin' | 'route-destination') => void;
	export let swapRoutePoints: () => void;
	export let handleConfirmRoute: () => void;
	export let backToStore: () => void;
	export let resetToMap: () => void;
</script>

<div class="flex h-full flex-col bg-[#f3f4f8]">
	<div class="relative flex-1">
		<svg viewBox="0 0 500 600" class="h-full w-full">
			<defs>
				<pattern id="grid-plan" width="40" height="40" patternUnits="userSpaceOnUse">
					<path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e3e6ef" stroke-width="0.5" />
				</pattern>
			</defs>
			<rect width="500" height="600" fill="url(#grid-plan)" />

			<rect x="50" y="80" width="120" height="80" fill="#ff9966" opacity="0.5" />
			<rect x="150" y="250" width="180" height="120" fill="#ffcc99" opacity="0.5" />
			<ellipse cx="300" cy="250" rx="70" ry="50" fill="#9966ff" opacity="0.5" />

			<circle cx="250" cy="150" r="15" fill="#ff4444" />
			<text x="250" y="130" text-anchor="middle" class="text-sm font-bold" fill="#ff4444">
				{destination || routeDestinationStore?.name}
			</text>
			<text x="250" y="145" text-anchor="middle" class="text-xs" fill="#666">
				เคเอฟซี สยามพารากอน
			</text>
		</svg>

		<div class="absolute top-4 left-4">
			<button on:click={backToStore} class="rounded-full bg-white p-2 shadow-lg">
				<ChevronLeft class="h-6 w-6" />
			</button>
		</div>
		<div class="absolute top-4 right-4">
			<button on:click={resetToMap} class="rounded-full bg-white p-2 shadow-lg">
				<X class="h-6 w-6" />
			</button>
		</div>

		<div class="absolute top-16 left-4 right-4 rounded-3xl bg-white p-4 shadow-lg">
			<div class="flex flex-col gap-3 pr-10">
				<div class="flex items-center gap-3">
					<div class="flex w-6 justify-center">
						<div class="h-4 w-4 rounded-full border-2 border-slate-500 bg-white"></div>
					</div>
					<button
						on:click={() => openSearch('route-origin')}
						class="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-left text-base font-semibold text-gray-900 transition hover:border-slate-300"
					>
						{origin}
					</button>
				</div>
				<div class="flex items-center gap-3">
					<div class="flex w-6 justify-center">
						<MapPin class="h-5 w-5 text-rose-500" />
					</div>
					<button
						on:click={() => openSearch('route-destination')}
						class="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-left text-base font-semibold text-gray-900 transition hover:border-slate-300"
					>
						{destination || routeDestinationStore?.name || 'เลือกปลายทาง'}
					</button>
				</div>
			</div>
			<button
				class="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-100 p-2 text-slate-500"
				on:click={swapRoutePoints}
				aria-label="สลับจุด"
			>
				<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
				</svg>
			</button>
		</div>
	</div>

	<div class="rounded-t-[40px] bg-white px-6 py-8 shadow-xl">
		<div class="flex flex-col items-center gap-1">
			<p class="text-4xl font-bold text-slate-900">{routeTime}</p>
			<p class="text-sm text-slate-500">{routeMeta}</p>
		</div>

		<div class="mt-6 rounded-3xl bg-slate-50 p-4">
			<div class="flex items-center justify-between text-sm font-semibold text-slate-500">
				<span class="flex items-center gap-2">
					<MapPin class="h-4 w-4" />
					ต้นทาง
				</span>
				<span>ปลายทาง</span>
			</div>
			<div class="mt-3 flex items-center justify-between text-base font-semibold text-slate-900">
				<span>{origin}</span>
				<span class="text-right">{destination || routeDestinationStore?.name}</span>
			</div>
		</div>

		<div class="mt-6 flex gap-4">
			<button
				on:click={backToStore}
				class="flex-1 rounded-full border border-slate-300 bg-white py-3 text-base font-semibold text-slate-600"
			>
				เริ่มต้น
			</button>
			<button
				on:click={handleConfirmRoute}
				class="flex-1 rounded-full bg-[#2563eb] py-3 text-base font-semibold text-white shadow-lg"
			>
				ยืนยัน
			</button>
		</div>
	</div>
</div>
