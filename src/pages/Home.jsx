import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { categories, mockPlaces } from '../data/mockData';
import { MapPin, ChevronRight, Phone } from 'lucide-react';

const Home = () => {
    const recommendedPlaces = mockPlaces.slice(0, 3); // 추천 장소 3개

    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <section className="bg-primary-50 rounded-2xl p-6 md:p-10 text-center space-y-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                        오늘, <span className="text-primary-600">어떤 즐거움</span>을<br />
                        찾고 계신가요?
                    </h1>
                    <p className="text-gray-600 mt-3 text-lg">
                        내 주변의 문화시설, 배움터, 나들이 장소를<br className="md:hidden" /> 쉽고 빠르게 찾아보세요.
                    </p>
                </motion.div>

                <div className="flex justify-center gap-4 mt-6">
                    <Link
                        to="/map"
                        className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg transition-all transform hover:scale-105"
                    >
                        문화시설 찾기
                    </Link>
                </div>
            </section>

            {/* Categories */}
            <section>
                <h2 className="text-2xl font-bold mb-4 px-2">둘러보기</h2>
                <div className="grid grid-cols-3 gap-3 md:gap-6">
                    {categories.map((cat, index) => (
                        <Link
                            key={cat.id}
                            to={`/map?category=${cat.id}`}
                            className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col items-center justify-center gap-2 hover:shadow-md transition-shadow aspect-square md:aspect-auto md:py-8"
                        >
                            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                                {/* 아이콘 매핑은 실제 구현시 lucide-react 동적 컴포넌트 활용 또는 조건부 렌더링 필요 */}
                                <div className="font-bold text-xl">{index === 0 ? '🎬' : index === 1 ? '🏫' : '🌳'}</div>
                            </div>
                            <span className="font-bold text-gray-800">{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Recommended Places */}
            <section>
                <div className="flex justify-between items-end mb-4 px-2">
                    <h2 className="text-2xl font-bold">오늘의 추천</h2>
                    <Link to="/map" className="text-primary-600 text-sm font-medium flex items-center">
                        더보기 <ChevronRight size={16} />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recommendedPlaces.map((place) => (
                        <div key={place.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                            <img src={place.image} alt={place.name} className="w-full h-48 object-cover" />
                            <div className="p-5">
                                <div className="flex gap-2 mb-2">
                                    {place.tags.map(tag => (
                                        <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{place.name}</h3>
                                <div className="flex items-center text-gray-500 text-sm mb-3">
                                    <MapPin size={14} className="mr-1" />
                                    {place.address}
                                </div>
                                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                                    {place.description}
                                </p>
                                <div className="flex gap-2">
                                    <Link
                                        to={`/detail/${place.id}`}
                                        className="flex-1 bg-gray-50 text-gray-700 py-2 rounded-lg text-center font-medium hover:bg-gray-100 transition-colors"
                                    >
                                        상세보기
                                    </Link>
                                    <a
                                        href={`tel:${place.phone}`}
                                        className="w-10 flex items-center justify-center bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                                    >
                                        <Phone size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
