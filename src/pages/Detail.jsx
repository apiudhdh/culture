import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockPlaces, categories } from '../data/mockData';
import { MapPin, Phone, Clock, DollarSign, ArrowLeft, Share2, Heart } from 'lucide-react';

const Detail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const place = mockPlaces.find(p => p.id === parseInt(id));

    if (!place) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
                <h2 className="text-2xl font-bold text-gray-800">장소를 찾을 수 없습니다.</h2>
                <button
                    onClick={() => navigate(-1)}
                    className="text-primary-600 font-medium hover:underline"
                >
                    뒤로 가기
                </button>
            </div>
        );
    }

    const categoryName = categories.find(c => c.id === place.category)?.name;

    return (
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header Image */}
            <div className="relative h-64 md:h-80">
                <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover"
                />
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm p-2 rounded-full text-gray-800 hover:bg-white transition-colors"
                >
                    <ArrowLeft size={24} />
                </button>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 space-y-6">
                <div>
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                            {categoryName}
                        </span>
                        <div className="flex gap-2 text-gray-400">
                            <button className="hover:text-red-500 transition-colors"><Heart size={24} /></button>
                            <button className="hover:text-blue-500 transition-colors"><Share2 size={24} /></button>
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{place.name}</h1>
                    <div className="flex items-center text-gray-600">
                        <MapPin size={18} className="mr-1" />
                        {place.address}
                    </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-5 space-y-3">
                    <h3 className="font-bold text-gray-900 text-lg">상세 정보</h3>
                    <div className="flex items-start gap-3 text-gray-700">
                        <Clock size={20} className="text-gray-400 mt-0.5" />
                        <div>
                            <span className="font-medium block">운영 시간</span>
                            <span>{place.details.hours}</span>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 text-gray-700">
                        <DollarSign size={20} className="text-gray-400 mt-0.5" />
                        <div>
                            <span className="font-medium block">이용 요금</span>
                            <span>{place.details.price}</span>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 text-gray-700">
                        <div className="w-5 flex justify-center mt-0.5 text-gray-400 font-bold">P</div>
                        <div>
                            <span className="font-medium block">편의 시설</span>
                            <div className="flex gap-2 mt-1">
                                {place.details.convenience.map(item => (
                                    <span key={item} className="text-xs bg-white border border-gray-200 px-2 py-1 rounded text-gray-600">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">소개</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        {place.description}
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4 border-t border-gray-100">
                    <a
                        href={`tel:${place.phone}`}
                        className="flex-1 bg-primary-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-700 transition-colors"
                    >
                        <Phone size={20} />
                        전화 문의
                    </a>
                    {/* 실제 지도 연동 시 길찾기 링크 추가 */}
                    <button
                        className="flex-1 bg-white border-2 border-primary-600 text-primary-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-50 transition-colors"
                    >
                        <MapPin size={20} />
                        길찾기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Detail;
