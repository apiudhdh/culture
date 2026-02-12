import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { categories, mockPlaces } from '../data/mockData';
import { MapPin, Search, Filter } from 'lucide-react';
import clsx from 'clsx';

const CultureMap = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const activeCategory = searchParams.get('category') || 'all';
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPlaces = mockPlaces.filter(place => {
        const matchCategory = activeCategory === 'all' || place.category === activeCategory;
        const matchSearch = place.name.includes(searchTerm) || place.address.includes(searchTerm);
        return matchCategory && matchSearch;
    });

    return (
        <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
                <input
                    type="text"
                    placeholder="장소명, 지역명 검색"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-lg"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <button
                    onClick={() => setSearchParams({ category: 'all' })}
                    className={clsx(
                        'px-4 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-colors',
                        activeCategory === 'all'
                            ? 'bg-gray-900 text-white'
                            : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                    )}
                >
                    전체
                </button>
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => setSearchParams({ category: cat.id })}
                        className={clsx(
                            'px-4 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-colors',
                            activeCategory === cat.id
                                ? 'bg-primary-600 text-white'
                                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                        )}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Results Count */}
            <div className="text-sm text-gray-500 font-medium">
                총 <span className="text-primary-600 font-bold">{filteredPlaces.length}</span>개의 장소가 있습니다.
            </div>

            {/* List View */}
            <div className="space-y-4">
                {filteredPlaces.map(place => (
                    <Link to={`/detail/${place.id}`} key={place.id} className="block bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow flex gap-4">
                        <img src={place.image} alt={place.name} className="w-24 h-24 rounded-lg object-cover bg-gray-100" />
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <h3 className="text-lg font-bold text-gray-900 mb-1">{place.name}</h3>
                                <span className="text-xs font-medium px-2 py-0.5 bg-gray-100 text-gray-600 rounded hidden md:block">{categories.find(c => c.id === place.category)?.name}</span>
                            </div>

                            <div className="flex items-center text-gray-500 text-sm mb-2">
                                <MapPin size={14} className="mr-1 flex-shrink-0" />
                                <span className="truncate">{place.address}</span>
                            </div>
                            <p className="text-gray-600 text-sm line-clamp-1">
                                {place.description}
                            </p>
                            <div className="mt-2 flex gap-2">
                                {place.tags.slice(0, 2).map(tag => (
                                    <span key={tag} className="text-xs text-primary-600 bg-primary-50 px-2 py-0.5 rounded">#{tag}</span>
                                ))}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CultureMap;
