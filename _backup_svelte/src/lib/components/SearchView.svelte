<script lang="ts">
	import { ChevronLeft, Search, X } from 'lucide-svelte';

type Store = {
	id: number;
	name: string;
	floor: string;
	floorThai: string;
	hours: string;
	logo: string;
	logoSrc: string;
	color: string;
	address: string;
	category: string;
};

	export let searchQuery = '';
	export let searchInput: HTMLInputElement | null = null;
	export let selectedFilter: string;
	export let filters: string[] = [];
	export let filteredStores: Store[] = [];
	export let closeSearch: () => void;
	export let handleStoreClick: (store: Store) => void;
	export let setSelectedFilter: (f: string) => void;
</script>

<div class="flex h-full flex-col bg-gray-100">
	<div class="bg-white px-4 py-3 shadow-sm">
		<div class="flex items-center gap-3">
			<button on:click={closeSearch} class="p-1">
				<ChevronLeft class="h-6 w-6" />
			</button>
			<div class="relative flex-1">
				<input
					type="text"
					placeholder="ค้นหาที่นี่ . . ."
					bind:this={searchInput}
					bind:value={searchQuery}
					class="w-full rounded-full bg-gray-100 px-4 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
			</div>
			<button on:click={closeSearch} class="p-1">
				<X class="h-6 w-6" />
			</button>
		</div>
	</div>

	<div class="flex gap-2 overflow-x-auto bg-white px-4 py-3">
		{#each filters as filter}
			<button
				type="button"
				class={`flex-shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${
					selectedFilter === filter ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-700'
				}`}
				on:click={() => setSelectedFilter(filter)}
			>
				{filter}
			</button>
		{/each}
	</div>

	<div class="flex-1 overflow-y-auto px-4 py-4">
		<div class="divide-y rounded-2xl bg-white shadow-sm">
			{#each filteredStores as store (store.id)}
				<button
					class="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-gray-50"
					on:click={() => handleStoreClick(store)}
				>
					<div class={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gray-100`}>
						{#if store.logoSrc}
							<img src={store.logoSrc} alt={`${store.name} logo`} class="h-10 w-10 object-contain" />
						{:else}
							<span class="text-3xl">{store.logo}</span>
						{/if}
					</div>
					<div class="flex-1">
						<h3 class="font-semibold text-gray-900">{store.name}</h3>
						<p class="text-sm text-gray-600">{store.floor}</p>
						<p class="text-sm text-gray-500">{store.hours}</p>
					</div>
				</button>
			{/each}
		</div>
	</div>
</div>
