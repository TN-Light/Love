'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Theme = 'day' | 'night';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    triggerLanterns: (count?: number) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
}

// Floating Cloud Component
function Cloud({ style, delay = 0 }: { style: React.CSSProperties; delay?: number }) {
    return (
        <motion.div
            className="absolute pointer-events-none"
            style={style}
            initial={{ x: -100, opacity: 0 }}
            animate={{
                x: [0, 20, 0],
                opacity: 1
            }}
            transition={{
                x: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 1, delay }
            }}
        >
            <div className="relative">
                <div className="w-24 h-12 bg-white/80 rounded-full blur-sm" />
                <div className="absolute -top-4 left-6 w-16 h-10 bg-white/80 rounded-full blur-sm" />
                <div className="absolute -top-2 left-14 w-12 h-8 bg-white/80 rounded-full blur-sm" />
            </div>
        </motion.div>
    );
}

// Night Cloud (darker)
function NightCloud({ style, delay = 0 }: { style: React.CSSProperties; delay?: number }) {
    return (
        <motion.div
            className="absolute pointer-events-none"
            style={style}
            initial={{ x: -100, opacity: 0 }}
            animate={{
                x: [0, 15, 0],
                opacity: 0.6
            }}
            transition={{
                x: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 1, delay }
            }}
        >
            <div className="relative">
                <div className="w-28 h-14 bg-slate-700/50 rounded-full blur-md" />
                <div className="absolute -top-5 left-8 w-18 h-12 bg-slate-700/50 rounded-full blur-md" />
                <div className="absolute -top-3 left-16 w-14 h-10 bg-slate-700/50 rounded-full blur-md" />
            </div>
        </motion.div>
    );
}

// Beautiful Star Shape Component
function Star({ left, top, size, delay, duration }: {
    left: string;
    top: string;
    size: number;
    delay: number;
    duration: number;
}) {
    return (
        <motion.div
            className="absolute"
            style={{ left, top }}
            animate={{
                opacity: [0.4, 1, 0.4],
                scale: [0.8, 1.2, 0.8],
            }}
            transition={{
                duration,
                repeat: Infinity,
                delay,
                ease: 'easeInOut',
            }}
        >
            {/* 4-pointed star shape */}
            <svg
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="white"
                style={{ filter: `drop-shadow(0 0 ${size / 2}px rgba(255, 255, 255, 0.8))` }}
            >
                <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" />
            </svg>
        </motion.div>
    );
}

// Shooting Star with Glowing Tail
function ShootingStar({ delay, startX, startY }: { delay: number; startX: number; startY: number }) {
    return (
        <motion.div
            className="absolute"
            style={{
                left: `${startX}%`,
                top: `${startY}%`,
            }}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{
                x: [0, 400],
                y: [0, 200],
                opacity: [0, 1, 1, 0],
            }}
            transition={{
                duration: 2,
                delay,
                repeat: Infinity,
                repeatDelay: 10 + Math.random() * 8,
                ease: 'easeOut',
            }}
        >
            {/* Main tail gradient */}
            <div
                className="absolute"
                style={{
                    width: '180px',
                    height: '2px',
                    background: 'linear-gradient(90deg, transparent 0%, rgba(100, 200, 255, 0.2) 20%, rgba(150, 180, 255, 0.5) 50%, rgba(220, 240, 255, 0.9) 90%, white 100%)',
                    transform: 'rotate(27deg) translateX(-180px)',
                    transformOrigin: 'right center',
                    filter: 'blur(0.5px)',
                    borderRadius: '50px',
                }}
            />
            {/* Secondary tail (wider glow) */}
            <div
                className="absolute"
                style={{
                    width: '140px',
                    height: '6px',
                    background: 'linear-gradient(90deg, transparent 0%, rgba(180, 100, 255, 0.1) 30%, rgba(100, 200, 255, 0.2) 70%, rgba(200, 230, 255, 0.4) 100%)',
                    transform: 'rotate(27deg) translateX(-140px)',
                    transformOrigin: 'right center',
                    filter: 'blur(2px)',
                    borderRadius: '50px',
                }}
            />
        </motion.div>
    );
}

// Beautiful Starry Night Sky
function Stars() {
    // Large bright stars
    const brightStars = [
        { left: '5%', top: '8%', size: 16, delay: 0, duration: 3 },
        { left: '15%', top: '15%', size: 14, delay: 0.5, duration: 2.5 },
        { left: '25%', top: '5%', size: 18, delay: 1, duration: 3.5 },
        { left: '35%', top: '20%', size: 12, delay: 0.3, duration: 2.8 },
        { left: '50%', top: '10%', size: 20, delay: 0.8, duration: 3.2 },
        { left: '65%', top: '18%', size: 15, delay: 0.2, duration: 2.6 },
        { left: '75%', top: '8%', size: 17, delay: 1.2, duration: 3 },
        { left: '85%', top: '25%', size: 14, delay: 0.6, duration: 2.9 },
        { left: '92%', top: '12%', size: 16, delay: 0.9, duration: 3.1 },
    ];

    // Medium stars
    const mediumStars = useMemo(() => Array.from({ length: 25 }, (_, i) => ({
        left: `${5 + Math.random() * 90}%`,
        top: `${5 + Math.random() * 50}%`,
        size: 8 + Math.random() * 6,
        delay: Math.random() * 2,
        duration: 2 + Math.random() * 2,
    })), []);

    // Small twinkling stars (dots with glow)
    const smallStars = useMemo(() => Array.from({ length: 80 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 70}%`,
        size: 2 + Math.random() * 3,
        delay: Math.random() * 3,
        duration: 1.5 + Math.random() * 2,
    })), []);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Milky way glow effect */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    background: 'radial-gradient(ellipse 80% 40% at 30% 20%, rgba(200, 180, 255, 0.3), transparent)',
                }}
            />

            {/* Bright 4-pointed stars */}
            {brightStars.map((star, i) => (
                <Star key={`bright-${i}`} {...star} />
            ))}

            {/* Medium stars */}
            {mediumStars.map((star, i) => (
                <Star key={`medium-${i}`} {...star} />
            ))}

            {/* Small twinkling dots */}
            {smallStars.map((star) => (
                <motion.div
                    key={`small-${star.id}`}
                    className="absolute rounded-full bg-white"
                    style={{
                        left: star.left,
                        top: star.top,
                        width: star.size,
                        height: star.size,
                        boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, 0.6)`,
                    }}
                    animate={{
                        opacity: [0.3, 1, 0.3],
                        scale: [0.8, 1.1, 0.8],
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        delay: star.delay,
                    }}
                />
            ))}

            {/* Shooting stars in V-formation like birds flying */}

            {/* First V-formation */}
            {/* Leader (center) */}
            <ShootingStar delay={0} startX={30} startY={10} />
            {/* Left wing - wider spread */}
            <ShootingStar delay={0.4} startX={22} startY={6} />
            <ShootingStar delay={0.8} startX={14} startY={3} />
            <ShootingStar delay={1.2} startX={6} startY={1} />
            {/* Right wing - wider spread */}
            <ShootingStar delay={0.4} startX={38} startY={14} />
            <ShootingStar delay={0.8} startX={46} startY={18} />
            <ShootingStar delay={1.2} startX={54} startY={22} />

            {/* Second V-formation */}
            {/* Leader (center) */}
            <ShootingStar delay={10} startX={35} startY={12} />
            {/* Left wing - wider spread */}
            <ShootingStar delay={10.4} startX={27} startY={8} />
            <ShootingStar delay={10.8} startX={19} startY={4} />
            <ShootingStar delay={11.2} startX={11} startY={1} />
            {/* Right wing - wider spread */}
            <ShootingStar delay={10.4} startX={43} startY={16} />
            <ShootingStar delay={10.8} startX={51} startY={20} />
            <ShootingStar delay={11.2} startX={59} startY={24} />

            {/* Third V-formation */}
            {/* Leader (center) */}
            <ShootingStar delay={20} startX={25} startY={14} />
            {/* Left wing - wider spread */}
            <ShootingStar delay={20.4} startX={17} startY={10} />
            <ShootingStar delay={20.8} startX={9} startY={6} />
            <ShootingStar delay={21.2} startX={1} startY={2} />
            {/* Right wing - wider spread */}
            <ShootingStar delay={20.4} startX={33} startY={18} />
            <ShootingStar delay={20.8} startX={41} startY={22} />
            <ShootingStar delay={21.2} startX={49} startY={26} />
        </div>
    );
}

// Realistic Detailed Moon
function Moon() {
    return (
        <motion.div
            className="absolute top-10 right-10 md:top-20 md:right-20 pointer-events-none"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
        >
            <div className="relative group">
                {/* Moon glow */}
                <div
                    className="absolute -inset-10 rounded-full opacity-50"
                    style={{
                        background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                        boxShadow: '0 0 80px rgba(255, 255, 255, 0.4)',
                    }}
                />

                {/* Moon body with texture */}
                <div
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full relative overflow-hidden"
                    style={{
                        background: 'radial-gradient(circle at 30% 30%, #fdfbf7 0%, #e2e2e2 50%, #c4c4c4 100%)',
                        boxShadow: 'inset -15px -15px 30px rgba(0,0,0,0.2), 0 0 30px rgba(255,255,255,0.8)',
                    }}
                >
                    {/* Craters - Realistic Placement */}
                    <div className="absolute top-1/4 left-1/4 w-6 h-6 rounded-full bg-[#ddd] opacity-60 shadow-inner" />
                    <div className="absolute top-1/3 left-1/2 w-3 h-3 rounded-full bg-[#ccc] opacity-70 shadow-inner" />
                    <div className="absolute bottom-1/4 right-1/4 w-8 h-8 rounded-full bg-[#bbb] opacity-40 shadow-inner" />
                    <div className="absolute bottom-1/3 left-1/5 w-4 h-4 rounded-full bg-[#d0d0d0] opacity-50 shadow-inner" />

                    {/* Detailed texture overlay */}
                    <div
                        className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100\' height=\'100\' filter=\'url(%23noise)\' opacity=\'0.5\'/%3E%3C/svg%3E")',
                            mixBlendMode: 'overlay'
                        }}
                    />
                </div>
            </div>
        </motion.div>
    );
}

// Theme Toggle Button
function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
    return (
        <motion.button
            onClick={onToggle}
            className="fixed top-6 right-6 z-50 p-4 rounded-full shadow-lg"
            style={{
                background: theme === 'day'
                    ? 'linear-gradient(145deg, #FFD1DC, #FFE4EC)'
                    : 'linear-gradient(145deg, #1a1a2e, #16213e)',
                boxShadow: theme === 'day'
                    ? '8px 8px 16px rgba(255, 150, 180, 0.3), -8px -8px 16px rgba(255, 255, 255, 0.9)'
                    : '8px 8px 16px rgba(0, 0, 0, 0.4), -8px -8px 16px rgba(50, 50, 80, 0.2)',
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={theme === 'day' ? 'Switch to Night' : 'Switch to Day'}
        >
            <AnimatePresence mode="wait">
                <motion.span
                    key={theme}
                    initial={{ rotate: -180, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 180, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-2xl block"
                >
                    {theme === 'day' ? '🌙' : '☀️'}
                </motion.span>
            </AnimatePresence>
        </motion.button>
    );
}

// Firefly Component
function Firefly({ delay }: { delay: number }) {
    return (
        <motion.div
            className="absolute rounded-full w-1 h-1 bg-yellow-400"
            style={{
                boxShadow: '0 0 4px 2px rgba(250, 250, 200, 0.6)',
                left: `${Math.random() * 100}%`,
                top: `${60 + Math.random() * 40}%`, // Bottom 40%
            }}
            animate={{
                x: [-10, 10, -5, 5, 0],
                y: [-10, -20, -10, 0, -10],
                opacity: [0, 1, 0.5, 1, 0],
            }}
            transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut"
            }}
        />
    );
}

// Floating Lantern Component (Custom SVG)
function Lantern({ x, y, id, onComplete }: { x: number; y: number; id: number; onComplete: (id: number) => void }) {
    return (
        <motion.div
            className="fixed pointer-events-none z-[9999]"
            style={{ left: x, top: y }}
            initial={{ scale: 0, opacity: 0, y: 0 }}
            animate={{
                y: -1200, // Float up high
                x: (Math.random() - 0.5) * 200, // Gentle drift sideways
                scale: 1,
                opacity: [0, 1, 1, 0], // Fade in, stay visible, fade out at end
                rotate: [-5, 5, -5] // Gentle sway
            }}
            transition={{
                y: { duration: 15 + Math.random() * 5, ease: 'easeOut' },
                x: { duration: 15 + Math.random() * 5, ease: 'easeInOut' },
                opacity: { duration: 15 + Math.random() * 5, times: [0, 0.1, 0.9, 1] },
                scale: { duration: 0.5 },
                rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }}
            onAnimationComplete={() => onComplete(id)}
        >
            <div className="relative filter drop-shadow-[0_0_15px_rgba(255,140,0,0.6)]">
                {/* Lantern Body */}
                <svg width="40" height="60" viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Main Paper Shell */}
                    <path
                        d="M5 10C5 4.47715 9.47715 0 15 0H25C30.5228 0 35 4.47715 35 10V50C35 55.5228 30.5228 60 25 60H15C9.47715 60 5 55.5228 5 50V10Z"
                        fill="url(#lanternGradient)"
                    />
                    {/* Internal Flame Glow (Animated) */}
                    <motion.circle
                        cx="20" cy="45" r="8"
                        fill="url(#flameGradient)"
                        animate={{ opacity: [0.6, 1, 0.6], scale: [0.9, 1.1, 0.9] }}
                        transition={{ duration: 0.2 + Math.random() * 0.3, repeat: Infinity }}
                    />
                    {/* Top Rim */}
                    <rect x="10" y="0" width="20" height="4" fill="#8B4513" rx="1" />
                    {/* Bottom Rim */}
                    <rect x="12" y="56" width="16" height="4" fill="#8B4513" rx="1" />

                    {/* Vertical Ribs */}
                    <path d="M12 4V56" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
                    <path d="M28 4V56" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
                    <path d="M20 4V56" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />

                    {/* Gradients */}
                    <defs>
                        <linearGradient id="lanternGradient" x1="20" y1="0" x2="20" y2="60" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#FFB347" /> {/* Pastel Orange */}
                            <stop offset="50%" stopColor="#FF8C00" /> {/* Dark Orange */}
                            <stop offset="100%" stopColor="#FF4500" /> {/* Orange Red */}
                        </linearGradient>
                        <radialGradient id="flameGradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(20 45) rotate(90) scale(10)">
                            <stop offset="0%" stopColor="#FFFFE0" /> {/* Light Yellow */}
                            <stop offset="100%" stopColor="rgba(255, 165, 0, 0)" /> {/* Transparent Orange */}
                        </radialGradient>
                    </defs>
                </svg>

                {/* External Glow Blur */}
                <motion.div
                    className="absolute inset-0 bg-orange-400 rounded-full blur-xl opacity-20"
                    animate={{ opacity: [0.1, 0.3, 0.1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>
        </motion.div>
    );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>('day');
    const [mounted, setMounted] = useState(false);
    const [lanterns, setLanterns] = useState<{ id: number; x: number; y: number }[]>([]);

    useEffect(() => {
        setMounted(true);
        const saved = localStorage.getItem('valentineTheme') as Theme;
        if (saved) setTheme(saved);

        // Auto-switch to night mode after 7 PM
        const hour = new Date().getHours();
        if (!saved && (hour >= 19 || hour < 6)) {
            setTheme('night');
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'day' ? 'night' : 'day';
        setTheme(newTheme);
        localStorage.setItem('valentineTheme', newTheme);
    };

    const triggerLanterns = (count = 12) => {
        if (typeof window === 'undefined') return;

        const newLanterns = Array.from({ length: count }).map(() => ({
            id: Date.now() + Math.random(),
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 50, // Start below viewport
        }));
        setLanterns(prev => [...prev, ...newLanterns]);
    };

    // Global click handler attached to window
    useEffect(() => {
        const handleWindowClick = (e: MouseEvent) => {
            if (theme === 'night') {
                const target = e.target as HTMLElement;
                // Prevent spawning on interactive elements or explicitly excluded areas
                if (target.closest('button, a, input, textarea, select, [role="button"], [data-no-lantern="true"]')) {
                    return;
                }

                const newLantern = {
                    id: Date.now(),
                    x: e.clientX,
                    y: e.clientY,
                };
                setLanterns(prev => [...prev, newLantern]);
            }
        };

        window.addEventListener('click', handleWindowClick);
        return () => window.removeEventListener('click', handleWindowClick);
    }, [theme]);

    const removeLantern = (id: number) => {
        setLanterns(prev => prev.filter(l => l.id !== id));
    };

    if (!mounted) return <>{children}</>;

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, triggerLanterns }}>
            {/* Theme Toggle */}
            <ThemeToggle theme={theme} onToggle={toggleTheme} />

            {/* Background Layer with Click Handler for Lanterns */}
            <div
                className="fixed inset-0 -z-10 transition-all duration-1000 overflow-hidden"
                style={{
                    background: theme === 'day'
                        ? 'linear-gradient(180deg, #FFD1DC 0%, #FFE4EC 30%, #E0B0FF 70%, #FFDAB9 100%)'
                        : 'linear-gradient(180deg, #0f0c29 0%, #1a1a2e 30%, #302b63 70%, #24243e 100%)',
                    cursor: theme === 'night' ? 'crosshair' : 'default',
                }}
            />

            {/* Lanterns Layer */}
            <AnimatePresence>
                {lanterns.map(lantern => (
                    <Lantern
                        key={lantern.id}
                        id={lantern.id}
                        x={lantern.x}
                        y={lantern.y}
                        onComplete={removeLantern}
                    />
                ))}
            </AnimatePresence>

            {/* Day Mode - Clouds */}
            <AnimatePresence>
                {theme === 'day' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 -z-5 pointer-events-none overflow-hidden"
                    >
                        <Cloud style={{ top: '10%', left: '5%' }} delay={0} />
                        <Cloud style={{ top: '15%', right: '10%' }} delay={0.5} />
                        <Cloud style={{ top: '25%', left: '60%' }} delay={1} />
                        <Cloud style={{ top: '5%', left: '40%' }} delay={1.5} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Night Mode - Stars & Moon */}
            <AnimatePresence>
                {theme === 'night' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 -z-5 pointer-events-none overflow-hidden"
                    >
                        <Stars />
                        <Moon />
                        <NightCloud style={{ top: '20%', left: '10%' }} delay={0} />
                        <NightCloud style={{ top: '40%', right: '5%' }} delay={1} />



                        <div className="absolute bottom-10 left-10 text-white/50 animate-pulse text-sm pointer-events-none">
                            Tap anywhere to release a lantern... 🏮
                        </div>
                    </motion.div>
                )}

            </AnimatePresence>

            {/* Fireflies Layer (Above everything but below Modals) */}
            <AnimatePresence>
                {theme === 'night' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-30 pointer-events-none overflow-hidden"
                    >
                        {Array.from({ length: 20 }).map((_, i) => ( // Increased count slightly
                            <Firefly key={`firefly-${i}`} delay={Math.random() * 5} />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Content */}
            <div className={theme === 'night' ? 'dark' : ''}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
}
