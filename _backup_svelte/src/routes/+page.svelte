<script lang="ts">
	import storesCsv from '$lib/data/stores.csv?raw';
	import { onMount, tick } from 'svelte';
	import NavigationView from '$lib/components/NavigationView.svelte';
	import RoutePlanningView from '$lib/components/RoutePlanningView.svelte';
	import StoreDetailView from '$lib/components/StoreDetailView.svelte';
	import SearchView from '$lib/components/SearchView.svelte';
	import MainMapView from '$lib/components/MainMapView.svelte';
	import { Camera, ChevronLeft, DoorOpen, Info, MapPin, Navigation, MoveUpRight, MoveVertical, Phone, Search, Share2, X } from 'lucide-svelte';

	type View = 'map' | 'search' | 'storeDetail' | 'routePlanning' | 'navigation';
	type SearchContext = 'map' | 'route-origin' | 'route-destination';

	type Store = {
		id: number;
		name: string;
		floor: string;
		floorThai: string;
		hours: string;
		logo: string;
		color: string;
		address: string;
		category: string;
		logoSrc: string;
	};

	const stores = parseStoreCsv(storesCsv);

	const filters = ['ทั้งหมด', 'อาหารฟาสต์ฟู้ด', 'คาเฟ่', 'ชา/เครื่องดื่ม', 'ของหวาน', 'ซูเปอร์มาร์เก็ต'];
	const restaurantMarkers = [
		{ x: 110, y: 140 },
		{ x: 320, y: 260 },
		{ x: 130, y: 510 },
		{ x: 120, y: 450 }
	];
	const mapGreenMarkers = [
		{ x: 60, y: 100 },
		{ x: 390, y: 180 },
		{ x: 390, y: 250 },
		{ x: 450, y: 350 },
		{ x: 380, y: 420 },
		{ x: 40, y: 300 },
		{ x: 30, y: 360 },
		{ x: 480, y: 700 },
		{ x: 430, y: 780 }
	];
	const navigationGreenMarkers = [
		{ x: 60, y: 100 },
		{ x: 390, y: 180 },
		{ x: 450, y: 350 },
		{ x: 380, y: 420 },
		{ x: 480, y: 700 }
	];
	const navGridDots = Array.from({ length: 9 }, (_, i) => i);
	type IconComponent = typeof MapPin;

	const quickActions: { label: string; icon: IconComponent }[] = [
		{ label: 'ลิฟ', icon: MoveVertical },
		{ label: 'ประชาสัมพันธ์', icon: Info },
		{ label: 'บันไดเลื่อน', icon: MoveUpRight },
		{ label: 'ทางหนีไฟ', icon: DoorOpen }
	];

	function parseStoreCsv(raw: string): Store[] {
		const lines = raw.trim().split(/\r?\n/);
		const headers = splitCsvLine(lines.shift() ?? '');
		return lines
			.filter((line) => line.length)
			.map((line) => {
				const values = splitCsvLine(line);
				const record: Record<string, string> = {};
				headers.forEach((header, index) => {
					record[header] = values[index] ?? '';
				});
				return {
					id: Number(record.id),
					name: record.name,
					floor: record.floor,
					floorThai: record.floorThai,
					hours: record.hours?.replaceAll('"', '') ?? '',
					logo: record.logo,
					color: record.color,
					address: record.address,
					category: record.category,
					logoSrc: record.logoSrc
				};
			});
	}

	function splitCsvLine(line: string): string[] {
		const result: string[] = [];
		let current = '';
		let inQuotes = false;

		for (let i = 0; i < line.length; i += 1) {
			const char = line[i];
			if (char === '"') {
				inQuotes = !inQuotes;
				continue;
			}

			if (char === ',' && !inQuotes) {
				result.push(current.trim());
				current = '';
			} else {
				current += char;
			}
		}

		result.push(current.trim());
		return result.map((value) => value.replace(/^"(.*)"$/, '$1'));
	}

	let currentView: View = 'map';
	let lastViewBeforeSearch: View = 'map';
	let searchContext: SearchContext = 'map';
	let searchQuery = '';
	let selectedFilter = 'ทั้งหมด';
	let selectedStore: Store | null = null;
	let routeDestinationStore: Store = stores[0];
	let origin = 'ตำแหน่งของคุณ';
	let destination = '';
	let routeTime = '5 นาที';
	const routeMeta = '300 m - 20.30 AM';
	let searchInput: HTMLInputElement | null = null;
	let arViewMode: 'map' | 'split' | 'ar' = 'split';
	let isPortrait = true;
	let cameraVideo: HTMLVideoElement | null = null;
	let cameraStream: MediaStream | null = null;
	let cameraActive = false;
	const toggleModeMenu = () => {
		showModeMenu = !showModeMenu;
	};
	const setArViewMode = (mode: 'map' | 'split' | 'ar') => {
		arViewMode = mode;
		showModeMenu = false;
	};

	$: filteredStores = stores.filter(
		(store) =>
			store.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
			(selectedFilter === 'ทั้งหมด' || store.category === selectedFilter)
	);

	$: if (currentView === 'search') {
		tick().then(() => {
			searchInput?.focus();
		});
	}

function handleStoreClick(store: Store) {
	searchQuery = store.name;

	if (searchContext === 'route-origin') {
		origin = store.name;
		searchContext = 'map';
			currentView = lastViewBeforeSearch;
			lastViewBeforeSearch = 'map';
			return;
		}

		if (searchContext === 'route-destination') {
			destination = store.name;
			routeDestinationStore = store;
			searchContext = 'map';
			currentView = lastViewBeforeSearch;
			lastViewBeforeSearch = 'map';
			return;
		}

		selectedStore = store;
		currentView = 'storeDetail';
	}

	function handleStartRoute() {
		if (!selectedStore) return;
		routeDestinationStore = selectedStore;
		destination = selectedStore.name;
		currentView = 'routePlanning';
	}

	function handleConfirmRoute() {
		arViewMode = 'split';
		currentView = 'navigation';
	}

function openSearch(context: SearchContext = 'map') {
	searchContext = context;
	lastViewBeforeSearch = currentView;
	if (context === 'route-origin') {
		searchQuery = origin;
	} else if (context === 'route-destination') {
		searchQuery = destination || routeDestinationStore?.name || '';
	} else {
		searchQuery = '';
	}
	currentView = 'search';
}

	function closeSearch() {
		currentView = lastViewBeforeSearch;
		lastViewBeforeSearch = 'map';
		searchContext = 'map';
	}

	function backToStore() {
		if (selectedStore) {
			currentView = 'storeDetail';
		} else {
			currentView = 'map';
		}
	}

	function resetToMap() {
		currentView = 'map';
	}

function swapRoutePoints() {
	[origin, destination] = [destination || origin, origin];
}

	async function startCamera() {
		if (cameraActive) return;
		if (typeof navigator === 'undefined' || !navigator.mediaDevices) return;

		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				video: { facingMode: { ideal: 'environment' } },
				audio: false
			});
			cameraStream = stream;
			if (cameraVideo) {
				cameraVideo.srcObject = stream;
				await cameraVideo.play();
			}
			cameraActive = true;
		} catch (error) {
			console.error('Unable to start camera', error);
			cameraActive = false;
		}
	}

	function stopCamera() {
		if (cameraStream) {
			cameraStream.getTracks().forEach((track) => track.stop());
			cameraStream = null;
		}
		cameraActive = false;
		if (cameraVideo) {
			cameraVideo.srcObject = null;
		}
	}

	$: if (cameraVideo && cameraStream && cameraVideo.srcObject !== cameraStream) {
		cameraVideo.srcObject = cameraStream;
		cameraVideo.muted = true;
		cameraVideo.play()?.catch(() => {
			/* ignore autoplay blocks */
		});
	}

	onMount(() => {
		const updateOrientation = () => {
			isPortrait = window.innerHeight >= window.innerWidth;
		};

		updateOrientation();
		window.addEventListener('resize', updateOrientation);
		return () => {
			window.removeEventListener('resize', updateOrientation);
			stopCamera();
		};
	});

	let showModeMenu = false;

	$: needsCamera = currentView === 'navigation' && (arViewMode === 'split' || arViewMode === 'ar');
	$: if (needsCamera) {
		startCamera();
	} else {
		stopCamera();
	}
</script>

<div class="flex min-h-screen justify-center bg-slate-950 px-4 py-6">
	<div class="relative w-full max-w-sm overflow-hidden rounded-[32px] bg-slate-100 shadow-2xl">
		<div class="pointer-events-none absolute inset-0 rounded-[32px] border border-slate-900/20"></div>

		<div class="relative h-[720px] w-full bg-slate-100">
	
		{#if currentView === 'navigation'}
			<NavigationView
				bind:cameraVideo
				{cameraActive}
				{arViewMode}
				{showModeMenu}
				{routeDestinationStore}
				{routeTime}
				{routeMeta}
				{destination}
				{navigationGreenMarkers}
				{resetToMap}
				toggleModeMenu={toggleModeMenu}
				setArViewMode={setArViewMode}
			/>
		{:else if currentView === 'routePlanning'}
			<RoutePlanningView
				{origin}
				{destination}
				{routeDestinationStore}
				{routeTime}
				{routeMeta}
				openSearch={openSearch}
				swapRoutePoints={swapRoutePoints}
				handleConfirmRoute={handleConfirmRoute}
				backToStore={backToStore}
				resetToMap={resetToMap}
			/>
		{:else if currentView === 'storeDetail' && selectedStore}
			<StoreDetailView {selectedStore} openSearch={() => openSearch()} {resetToMap} {handleStartRoute} />
		{:else if currentView === 'search'}
			<SearchView
				bind:searchQuery
				bind:searchInput
				{filters}
				{selectedFilter}
				{filteredStores}
				closeSearch={closeSearch}
				handleStoreClick={handleStoreClick}
				setSelectedFilter={(f) => (selectedFilter = f)}
			/>
		{:else}
			<MainMapView
				{routeTime}
				{routeMeta}
				{quickActions}
				{navGridDots}
				{restaurantMarkers}
				{mapGreenMarkers}
				openSearch={() => openSearch()}
				openStoreDetail={() => {
					selectedStore = stores[0];
					currentView = 'storeDetail';
				}}
			/>
			{/if}
		</div>
	</div>
</div>
