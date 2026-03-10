import {
  DoorOpen,
  Info,
  MoveUpRight,
  MoveVertical,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import MainMapView from './components/MainMapView';
import NavigationView, { type ViewMode } from './components/NavigationView';
import RoutePlanningView, { type SearchContext } from './components/RoutePlanningView';
import SearchView from './components/SearchView';
import StoreDetailView from './components/StoreDetailView';
import storesRaw from './data/stores.csv?raw';
import { parseStoreCsv, type Store } from './utils/csvParser';

type View = 'map' | 'search' | 'storeDetail' | 'routePlanning' | 'navigation';

function App() {
  const [stores, setStores] = useState<Store[]>([]);
  const [currentView, setCurrentView] = useState<View>('map');
  const [lastViewBeforeSearch, setLastViewBeforeSearch] = useState<View>('map');
  const [searchContext, setSearchContext] = useState<SearchContext>('map');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('ทั้งหมด');
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);

  // Route state
  const [origin, setOrigin] = useState('ตำแหน่งของคุณ');
  const [destination, setDestination] = useState('');
  const [routeDestinationStore, setRouteDestinationStore] = useState<Store | null>(null);
  const [routeTime] = useState('5 นาที');
  const [routeMeta] = useState('300 m - 20.30 AM'); // Fixed value for demo

  // Camera / AR State
  const [arViewMode, setArViewMode] = useState<ViewMode>('split');
  const [showModeMenu, setShowModeMenu] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const cameraVideoRef = useRef<HTMLVideoElement | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);

  // Constants
  const filters = [
    'ทั้งหมด',
    'อาหารฟาสต์ฟู้ด',
    'คาเฟ่',
    'ชา/เครื่องดื่ม',
    'ของหวาน',
    'ซูเปอร์มาร์เก็ต',
  ];

  const restaurantMarkers = [
    { x: 110, y: 140 },
    { x: 320, y: 260 },
    { x: 130, y: 510 },
    { x: 120, y: 450 },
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
    { x: 430, y: 780 },
  ];

  const navigationGreenMarkers = [
    { x: 60, y: 100 },
    { x: 390, y: 180 },
    { x: 450, y: 350 },
    { x: 380, y: 420 },
    { x: 480, y: 700 },
  ];

  const navGridDots = Array.from({ length: 9 }, (_, i) => i);

  const quickActions = [
    { label: 'ลิฟ', icon: MoveVertical },
    { label: 'ประชาสัมพันธ์', icon: Info },
    { label: 'บันไดเลื่อน', icon: MoveUpRight },
    { label: 'ทางหนีไฟ', icon: DoorOpen },
  ];

  // Initialize stores
  useEffect(() => {
    const parsedStores = parseStoreCsv(storesRaw);
    setStores(parsedStores);
    if (parsedStores.length > 0 && !routeDestinationStore) {
      setRouteDestinationStore(parsedStores[0]);
    }
  }, []);

  // Filter logic
  const filteredStores = stores.filter(
    (store) =>
      store.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (selectedFilter === 'ทั้งหมด' || store.category === selectedFilter)
  );

  // Handlers
  const handleStoreClick = (store: Store) => {
    setSearchQuery(store.name);

    if (searchContext === 'route-origin') {
      setOrigin(store.name);
      setSearchContext('map');
      setCurrentView(lastViewBeforeSearch);
      setLastViewBeforeSearch('map');
      return;
    }

    if (searchContext === 'route-destination') {
      setDestination(store.name);
      setRouteDestinationStore(store);
      setSearchContext('map');
      setCurrentView(lastViewBeforeSearch);
      setLastViewBeforeSearch('map');
      return;
    }

    setSelectedStore(store);
    setCurrentView('storeDetail');
  };

  const handleStartRoute = () => {
    if (!selectedStore) return;
    setRouteDestinationStore(selectedStore);
    setDestination(selectedStore.name);
    setCurrentView('routePlanning');
  };

  const handleConfirmRoute = () => {
    setArViewMode('split');
    setCurrentView('navigation');
  };

  const openSearch = (context: SearchContext = 'map') => {
    setSearchContext(context);
    setLastViewBeforeSearch(currentView);

    if (context === 'route-origin') {
      setSearchQuery(origin === 'ตำแหน่งของคุณ' ? '' : origin);
    } else if (context === 'route-destination') {
      setSearchQuery(destination || routeDestinationStore?.name || '');
    } else {
      setSearchQuery('');
    }
    setCurrentView('search');
  };

  const closeSearch = () => {
    setCurrentView(lastViewBeforeSearch);
    setLastViewBeforeSearch('map');
    setSearchContext('map');
  };

  const backToStore = () => {
    if (selectedStore) {
      setCurrentView('storeDetail');
    } else {
      setCurrentView('map');
    }
  };

  const resetToMap = () => {
    setCurrentView('map');
  };

  const swapRoutePoints = () => {
    const tempOrigin = origin;
    setOrigin(destination || origin);
    setDestination(tempOrigin);
  };

  const toggleModeMenu = () => {
    setShowModeMenu(!showModeMenu);
  };

  // Camera Logic
  const startCamera = async () => {
    if (cameraActive) return;
    if (typeof navigator === 'undefined' || !navigator.mediaDevices) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      cameraStreamRef.current = stream;
      setCameraActive(true);

      // We need to attach stream to video element after state update and render
    } catch (error) {
      console.error('Unable to start camera', error);
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((track) => track.stop());
      cameraStreamRef.current = null;
    }
    setCameraActive(false);
    if (cameraVideoRef.current) {
      cameraVideoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    const needsCamera =
      currentView === 'navigation' &&
      (arViewMode === 'split' || arViewMode === 'ar');

    if (needsCamera) {
      startCamera();
    } else {
      stopCamera();
    }

    // Cleanup on unmount
    return () => {
      stopCamera();
    };
  }, [currentView, arViewMode]);

  useEffect(() => {
    if (cameraActive && cameraVideoRef.current && cameraStreamRef.current) {
      cameraVideoRef.current.srcObject = cameraStreamRef.current;
      cameraVideoRef.current.play().catch(() => { /* ignore */ });
    }
  }, [cameraActive, arViewMode]); // Re-attach if view mode creates new video element? 
  // Actually NavigationView mounts/unmounts video element based on cameraActive.
  // When cameraActive is true, NavigationView renders <video ref={cameraVideoRef}>.
  // So when cameraActive becomes true, React renders <video>.
  // Then this effect runs and attaches stream.

  return (
    <div className="flex min-h-screen justify-center bg-slate-100 sm:bg-slate-950 sm:px-4 sm:py-6">
      <div className="relative w-full h-[100dvh] sm:max-w-sm sm:h-[720px] overflow-hidden bg-slate-100 sm:rounded-[32px] shadow-none sm:shadow-2xl">
        <div className="pointer-events-none absolute inset-0 hidden sm:block rounded-[32px] border border-slate-900/20 z-50"></div>

        <div className="relative h-full w-full bg-slate-100">
          {currentView === 'navigation' ? (
            <NavigationView
              arViewMode={arViewMode}
              setArViewMode={setArViewMode}
              showModeMenu={showModeMenu}
              toggleModeMenu={toggleModeMenu}
              resetToMap={resetToMap}
              routeDestinationStore={routeDestinationStore}
              routeTime={routeTime}
              routeMeta={routeMeta}
              destination={destination}
              navigationGreenMarkers={navigationGreenMarkers}
              cameraActive={cameraActive}
              cameraVideoRef={cameraVideoRef}
            />
          ) : currentView === 'routePlanning' ? (
            <RoutePlanningView
              origin={origin}
              destination={destination}
              routeDestinationStore={routeDestinationStore}
              routeTime={routeTime}
              routeMeta={routeMeta}
              openSearch={openSearch}
              swapRoutePoints={swapRoutePoints}
              handleConfirmRoute={handleConfirmRoute}
              backToStore={backToStore}
              resetToMap={resetToMap}
            />
          ) : currentView === 'storeDetail' && selectedStore ? (
            <StoreDetailView
              selectedStore={selectedStore}
              openSearch={() => openSearch()}
              resetToMap={resetToMap}
              handleStartRoute={handleStartRoute}
            />
          ) : currentView === 'search' ? (
            <SearchView
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedFilter={selectedFilter}
              filters={filters}
              filteredStores={filteredStores}
              closeSearch={closeSearch}
              handleStoreClick={handleStoreClick}
              setSelectedFilter={setSelectedFilter}
            />
          ) : (
            <MainMapView
              routeTime={routeTime}
              routeMeta={routeMeta}
              quickActions={quickActions}
              navGridDots={navGridDots}
              restaurantMarkers={restaurantMarkers}
              mapGreenMarkers={mapGreenMarkers}
              openSearch={() => openSearch()}
              openStoreDetail={() => {
                if (stores.length > 0) {
                  setSelectedStore(stores[0]);
                  setCurrentView('storeDetail');
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
