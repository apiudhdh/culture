import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Map, BookOpen, User } from 'lucide-react';
import clsx from 'clsx';

const Layout = ({ children }) => {
    const location = useLocation();

    const navItems = [
        { path: '/', icon: Home, label: '홈' },
        { path: '/map', icon: Map, label: '문화찾기' },
        { path: '/community', icon: BookOpen, label: '소통방' },
        { path: '/mypage', icon: User, label: '내 정보' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Header */}
            <header className="fixed top-0 w-full bg-white shadow-sm z-50 h-16 flex items-center justify-between px-4 lg:px-8">
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary-600">문화청춘</span>
                </Link>
                <div className="hidden md:flex gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={clsx(
                                'text-lg font-medium transition-colors',
                                location.pathname === item.path
                                    ? 'text-primary-600'
                                    : 'text-gray-600 hover:text-primary-500'
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 pt-16 pb-20 md:pb-0">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    {children}
                </div>
            </main>

            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 h-16 flex justify-around items-center z-50 pb-safe">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={clsx(
                                'flex flex-col items-center justify-center w-full h-full',
                                isActive ? 'text-primary-600' : 'text-gray-500'
                            )}
                        >
                            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            <span className="text-xs mt-1 font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
};

export default Layout;
