export const categories = [
    { id: 'facility', name: '문화시설', icon: 'Film' },
    { id: 'learning', name: '배움터', icon: 'BookOpen' },
    { id: 'outing', name: '나들이', icon: 'Tent' },
];

export const mockPlaces = [
    {
        id: 1,
        name: '서울 실버 영화관',
        category: 'facility',
        address: '서울특별시 종로구 낙원동 284-6',
        description: '어르신들을 위한 추억의 명화 상영관. 55세 이상 2,000원 관람 가능.',
        phone: '02-3672-4232',
        image: 'https://images.unsplash.com/photo-1517604931442-710c8ef5ad25?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        tags: ['영화', '실내', '저렴함'],
        lat: 37.5724,
        lng: 126.9882,
        details: {
            hours: '10:00 - 19:00',
            price: '2,000원 (55세 이상)',
            convenience: ['엘리베이터', '휴게실']
        }
    },
    {
        id: 2,
        name: '종로 노인종합복지관',
        category: 'learning',
        address: '서울특별시 종로구 율곡로 19길 17-8',
        description: '다양한 시니어 강좌와 동아리 활동을 지원하는 복지관.',
        phone: '02-742-9500',
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        tags: ['교육', '취미', '동아리'],
        lat: 37.5775,
        lng: 127.0055,
        details: {
            hours: '09:00 - 18:00',
            price: '무료 (일부 강좌 유료)',
            convenience: ['식당', '강당', '상담실']
        }
    },
    {
        id: 3,
        name: '북서울 꿈의 숲',
        category: 'outing',
        address: '서울특별시 강북구 월계로 173',
        description: '경사가 완만하여 시니어 산책에 최적화된 대형 공원.',
        phone: '02-2289-4001',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        tags: ['산책', '자연', '힐링'],
        lat: 37.6202,
        lng: 127.0425,
        details: {
            hours: '24시간 개방',
            price: '무료',
            convenience: ['주차장', '화장실', '카페']
        }
    },
    {
        id: 4,
        name: '국립중앙박물관',
        category: 'facility',
        address: '서울특별시 용산구 서빙고로 137',
        description: '우리나라 역사와 문화유산을 한눈에 볼 수 있는 박물관.',
        phone: '02-2077-9000',
        image: 'https://images.unsplash.com/photo-1565060413063-4416a9648943?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        tags: ['역사', '전시', '실내'],
        lat: 37.5239,
        lng: 126.9803,
        details: {
            hours: '10:00 - 18:00 (수, 토 21:00까지)',
            price: '무료 (상설전시)',
            convenience: ['휠체어 대여', '음성안내기']
        }
    },
    {
        id: 5,
        name: '서울시 50플러스 중부캠퍼스',
        category: 'learning',
        address: '서울특별시 마포구 백범로 31길 21',
        description: '50+세대의 새로운 인생 설계를 위한 교육과 활동 지원.',
        phone: '02-460-5050',
        image: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        tags: ['재취업', '교육', '커뮤니티'],
        lat: 37.5469,
        lng: 126.9493,
        details: {
            hours: '09:00 - 21:00',
            price: '강좌별 상이',
            convenience: ['공유오피스', '북카페']
        }
    },
    {
        id: 6,
        name: '청계천 산책로',
        category: 'outing',
        address: '서울특별시 종로구 서린동 14-1',
        description: '도심 속을 흐르는 물길을 따라 걷는 쾌적한 산책 코스.',
        phone: '02-2290-6111',
        image: 'https://images.unsplash.com/photo-1620633857640-349f7ba30495?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        tags: ['물길', '야경', '평지'],
        lat: 37.5691,
        lng: 126.9787,
        details: {
            hours: '24시간 개방',
            price: '무료',
            convenience: ['벤치', '조명']
        }
    }
];
