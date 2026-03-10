<script lang="ts">
	import { ChevronLeft, MapPin, Phone, Share2, X } from 'lucide-svelte';

	type Store = {
		name: string;
		floorThai: string;
		floor: string;
		hours: string;
		logo: string;
		logoSrc?: string;
		color: string;
	};

	export let selectedStore: Store;
	export let openSearch: () => void;
	export let resetToMap: () => void;
	export let handleStartRoute: () => void;
</script>

<div class="flex h-full flex-col bg-gray-100">
	<div class="relative flex-1 bg-gray-200">
		<svg viewBox="0 0 500 400" class="h-full w-full">
			<defs>
				<pattern id="grid-detail" width="40" height="40" patternUnits="userSpaceOnUse">
					<path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ddd" stroke-width="0.5" />
				</pattern>
			</defs>
			<rect width="500" height="400" fill="url(#grid-detail)" />

			<circle cx="250" cy="200" r="20" fill="#ff4444" />
			<circle cx="250" cy="200" r="10" fill="#fff" />

			<rect x="200" y="150" width="100" height="30" fill="#fff" rx="4" />
			<text x="250" y="170" text-anchor="middle" class="text-sm font-bold" fill="#333">
				{selectedStore.name}
			</text>

			<text x="150" y="180" class="text-xs" fill="#ff6600">Burger King - Siam</text>
			<text x="150" y="195" class="text-xs" fill="#ff6600">Paragon, G Floor</text>
			<text x="250" y="280" class="text-sm" fill="#666">ซีไลฟ์ แบงคอกโอเชียน เวิลด์</text>
			<text x="250" y="295" class="text-xs" fill="#666">Aquarium In Central Bangkok</text>

			<circle cx="120" cy="320" r="15" fill="#6b7fff" />
			<rect x="350" y="310" width="30" height="25" fill="#66ccff" rx="2" />
		</svg>

		<div class="absolute top-4 left-4">
			<button on:click={openSearch} class="rounded-full bg-white p-2 shadow-lg">
				<ChevronLeft class="h-6 w-6" />
			</button>
		</div>
		<div class="absolute top-4 right-4">
			<button on:click={resetToMap} class="rounded-full bg-white p-2 shadow-lg">
				<X class="h-6 w-6" />
			</button>
		</div>

		<div class="pointer-events-auto absolute left-4 right-4 top-16 z-10">
			<button
				type="button"
				on:click={openSearch}
				class="flex w-full items-center gap-3 rounded-full bg-white px-4 py-3 shadow-lg"
			>
				<MapPin class="h-5 w-5 text-gray-600" />
				<span class="flex-1 text-left text-gray-600">ค้นหาที่นี่ . . .</span>
				<X class="h-5 w-5 text-gray-400" />
			</button>
		</div>

		<div class="absolute top-20 right-4 flex flex-col gap-2 text-sm font-semibold">
			<div class="rounded-lg bg-white px-3 py-2 shadow">1</div>
			<div class="rounded-lg bg-black px-3 py-2 text-white shadow">G</div>
		</div>
	</div>

	<div class="rounded-t-3xl bg-white px-6 py-6 shadow-lg">
		<div class="mb-4 flex items-start gap-4">
			<div class={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full ${selectedStore.color}`}>
				{#if selectedStore.logoSrc}
					<img src={selectedStore.logoSrc} alt={`${selectedStore.name} logo`} class="h-12 w-12 object-contain" />
				{:else}
					<span class="text-3xl">{selectedStore.logo}</span>
				{/if}
			</div>
			<div class="flex-1">
				<h2 class="mb-1 text-xl font-bold text-gray-900">{selectedStore.name}</h2>
				<div class="mb-2 flex items-center gap-2 text-sm text-gray-600">
					<span>{selectedStore.floorThai}</span>
				</div>
				<div class="text-sm text-gray-600">อาหารฟาสต์ฟู้ด</div>
				<div class="text-sm text-gray-600">{selectedStore.hours}</div>
			</div>
			<div class="flex items-center gap-2">
				<button class="rounded-full bg-gray-100 p-2" aria-label="โทร">
					<Phone class="h-5 w-5 text-gray-600" />
				</button>
				<button class="rounded-full bg-gray-100 p-2" aria-label="แชร์ร้าน">
					<Share2 class="h-5 w-5 text-gray-600" />
				</button>
			</div>
		</div>

		<button
			on:click={handleStartRoute}
			class="mb-3 w-full rounded-full border-2 border-gray-900 py-3 font-semibold text-gray-900 transition-colors hover:bg-gray-900 hover:text-white"
		>
			เส้นทาง
		</button>
	</div>
</div>
