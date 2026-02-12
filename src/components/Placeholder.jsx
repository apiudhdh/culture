import React from 'react';

const Placeholder = ({ title }) => {
    return (
        <div className="flex flex-col items-center justify-center p-10 text-center text-gray-500 min-h-[50vh]">
            <div className="text-5xl mb-4">🚧</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
            <p>준비 중인 서비스입니다.</p>
        </div>
    );
};

export default Placeholder;
