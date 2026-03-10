import { ChevronLeft, X } from 'lucide-react';
import React, { useEffect, useRef } from 'react';
import { type Store } from '../utils/csvParser';

interface SearchViewProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    selectedFilter: string;
    filters: string[];
    filteredStores: Store[];
    closeSearch: () => void;
    handleStoreClick: (store: Store) => void;
    setSelectedFilter: (f: string) => void;
}
f
const SearchView: React.FC<SearchViewProps> = ({
    searchQuery,
    setSearchQuery,
    selectedFilter,
    filters,
    filteredStores,
    closeSearch,
    handleStoreClick,
    setSelectedFilter,
}) => {
    const searchInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // Focus input on mount
        searchInputRef.current?.focus();
    }, []);

    return (
        <div className="flex h-full flex-col bg-gray-100">
            <div className="bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center gap-3">
                    <button onClick={closeSearch} className="p-1">
                        <ChevronLeft className="h-6 w-6" />
                    </button>
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="ค้นหาที่นี่ . . ."
                            ref={searchInputRef}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-full bg-gray-100 px-4 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button onClick={closeSearch} className="p-1">
                        <X className="h-6 w-6" />
                    </button>
                </div>
            </div>

            <div className="flex gap-2 overflow-x-auto bg-white px-4 py-3">
                {filters.map((filter) => (
                    <button
                        key={filter}
                        type="button"
                        className={`flex-shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${selectedFilter === filter
                            ? 'bg-gray-800 text-white'
                            : 'bg-gray-200 text-gray-700'
                            }`}
                        onClick={() => setSelectedFilter(filter)}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
                <div className="divide-y rounded-2xl bg-white shadow-sm">
                    {filteredStores.map((store) => (
                        <button
                            key={store.id}
                            className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-gray-50"
                            onClick={() => handleStoreClick(store)}
                        >
                            <div
                                className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gray-100`}
                            >
                                {store.logoSrc ? (
                                    <img
                                        src={store.logoSrc}
                                        alt={`${store.name} logo`}
                                        className="h-10 w-10 object-contain"
                                    />
                                ) : (
                                    <span className="text-3xl">{store.logo}</span>
                                )}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-900">{store.name}</h3>
                                <p className="text-sm text-gray-600">{store.floor}</p>
                                <p className="text-sm text-gray-500">{store.hours}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SearchView;
