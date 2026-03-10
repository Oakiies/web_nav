<script lang="ts">
	import { MapPin, Search, X } from 'lucide-svelte';

	type IconComponent = typeof MapPin;
	type QuickAction = { label: string; icon: IconComponent };

	export let routeTime: string;
	export let routeMeta: string;
	export let quickActions: QuickAction[] = [];
	export let navGridDots: number[] = [];
	export let restaurantMarkers: { x: number; y: number }[] = [];
	export let mapGreenMarkers: { x: number; y: number }[] = [];
	export let openSearch: () => void;
	export let openStoreDetail: () => void;
</script>

<div class="relative h-full w-full overflow-hidden bg-gray-200">
	<div class="absolute inset-0">
		<svg viewBox="0 0 500 800" class="h-full w-full">
			<defs>
				<pattern id="grid-main" width="40" height="40" patternUnits="userSpaceOnUse">
					<path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ddd" stroke-width="0.5" />
				</pattern>
			</defs>
			<rect width="500" height="800" fill="url(#grid-main)" />

			<rect x="50" y="100" width="120" height="80" fill="#ff9966" opacity="0.7" />
			<text x="110" y="145" text-anchor="middle" class="text-lg font-bold" fill="#fff">Floor 2</text>

			<rect x="80" y="400" width="180" height="150" fill="#ffcc99" opacity="0.7" />
			<text x="170" y="440" text-anchor="middle" class="text-xl font-bold" fill="#ff6600">Canteen</text>
			<text x="170" y="520" text-anchor="middle" class="text-xl font-bold" fill="#ff6600">Canteen</text>

			<rect x="200" y="220" width="100" height="80" fill="#66cc99" opacity="0.7" />
			<text x="250" y="265" text-anchor="middle" class="text-lg font-bold" fill="#fff">Django</text>

			<rect x="100" y="280" width="80" height="60" fill="#66cc99" opacity="0.7" />
			<text x="140" y="315" text-anchor="middle" class="text-lg font-bold" fill="#fff">Stairs</text>

			<ellipse cx="250" cy="380" rx="80" ry="60" fill="#9966ff" opacity="0.7" />
			<text x="250" y="375" text-anchor="middle" class="text-lg font-bold" fill="#fff">Restroom</text>
			<ellipse cx="300" cy="480" rx="80" ry="60" fill="#9966ff" opacity="0.7" />
			<text x="300" y="485" text-anchor="middle" class="text-lg font-bold" fill="#fff">Restroom</text>

			<rect x="280" y="330" width="100" height="80" fill="#999" opacity="0.6" />
			<text x="330" y="375" text-anchor="middle" class="text-lg font-bold" fill="#fff">Utility</text>

			<rect x="320" y="520" width="100" height="80" fill="#999" opacity="0.6" />
			<text x="370" y="555" text-anchor="middle" class="text-base font-bold" fill="#fff">Storage</text>
			<text x="370" y="575" text-anchor="middle" class="text-base font-bold" fill="#fff">Storage</text>

			<circle cx="260" cy="180" r="15" fill="#ff4444" opacity="0.9" />
			<circle cx="260" cy="180" r="8" fill="#fff" />

			{#each restaurantMarkers as pos, i (i)}
				<g>
					<circle cx={pos.x} cy={pos.y} r="18" fill="#ff6600" opacity="0.9" />
					<rect x={pos.x - 6} y={pos.y - 4} width="12" height="8" fill="#fff" rx="1" />
				</g>
			{/each}

			{#each mapGreenMarkers as pos, i (i)}
				<circle cx={pos.x} cy={pos.y} r="12" fill="#22cc77" opacity="0.9" />
			{/each}
		</svg>

		<div class="absolute bottom-32 left-1/2 -translate-x-1/2 transform rounded-full bg-white px-6 py-3 text-center shadow-lg">
			<div class="text-2xl font-bold text-gray-800">{routeTime}</div>
			<div class="text-xs text-gray-600">{routeMeta}</div>
		</div>
	</div>

	<div class="pointer-events-auto absolute left-4 right-4 top-4 z-20">
		<button
			type="button"
			on:click={openSearch}
			class="flex w-full items-center gap-3 rounded-full bg-white px-4 py-3 shadow-lg"
		>
			<Search class="h-5 w-5 text-gray-600" />
			<span class="flex-1 text-left text-gray-600">ค้นหาที่นี่ . . .</span>
			<X class="h-5 w-5 text-gray-400" />
		</button>
	</div>

	<div class="absolute bottom-0 left-0 right-0 space-y-3 px-4 pb-4">
		<div class="flex gap-2 overflow-x-auto scrollbar-hide">
			{#each quickActions as action (action.label)}
				<button
					type="button"
					class="flex flex-shrink-0 items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-sm font-medium text-gray-800 shadow"
				>
					<svelte:component this={action.icon} class="h-4 w-4" />
					<span>{action.label}</span>
				</button>
			{/each}
		</div>

		<div class="rounded-[28px] bg-white/95 px-6 py-4 text-gray-800 shadow-lg backdrop-blur">
			<div class="grid grid-cols-3 gap-6 text-center">
				<button type="button" class="flex flex-col items-center gap-2">
					<MapPin class="h-6 w-6" />
					<span class="text-sm font-semibold">แผนที่</span>
				</button>
				<button type="button" class="flex flex-col items-center gap-2 text-gray-600" on:click={openSearch}>
					<div class="grid h-7 w-7 grid-cols-3 gap-1">
						{#each navGridDots as dot (dot)}
							<div class="h-1.5 w-1.5 rounded-full bg-current"></div>
						{/each}
					</div>
					<span class="text-sm font-semibold">หมวดหมู่</span>
				</button>
				<button type="button" class="flex flex-col items-center gap-2 text-gray-600" on:click={openStoreDetail}>
					<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
					</svg>
					<span class="text-sm font-semibold">แผนที่ AR</span>
				</button>
			</div>
		</div>
	</div>
</div>
