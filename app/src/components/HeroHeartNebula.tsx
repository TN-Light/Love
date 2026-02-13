'use client';

import { useTheme } from './ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

// 🧸 Teddy Bear
const TeddyBear = () => (
    <motion.div
        className="absolute bottom-10 left-10 md:bottom-20 md:left-20 z-0 pointer-events-none select-none"
        initial={{ y: 100, opacity: 0, rotate: -10 }}
        animate={{
            y: [0, -10, 0],
            rotate: [-10, -5, -10],
            opacity: 1
        }}
        exit={{ y: 100, opacity: 0 }}
        transition={{
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 0.5 }
        }}
    >
        <div className="text-[100px] md:text-[150px] filter drop-shadow-xl">
            🧸
        </div>
    </motion.div>
);

// 🌸 Flowers
const Flowers = () => (
    <motion.div
        className="absolute bottom-0 right-0 left-0 h-32 pointer-events-none overflow-hidden z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
    >
        {/* Flower 1 */}
        <motion.div
            className="absolute bottom-[-10px] left-[10%] text-[60px] md:text-[80px] filter drop-shadow-lg"
            animate={{ rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
            🌻
        </motion.div>
        {/* Flower 2 */}
        <motion.div
            className="absolute bottom-[10px] left-[25%] text-[50px] md:text-[70px] filter drop-shadow-lg"
            animate={{ rotate: [0, -5, 0], y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
            🌷
        </motion.div>
        {/* Flower 3 */}
        <motion.div
            className="absolute bottom-[5px] right-[20%] text-[65px] md:text-[85px] filter drop-shadow-lg"
            animate={{ rotate: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
            🌸
        </motion.div>
        {/* Flower 4 */}
        <motion.div
            className="absolute bottom-[-5px] right-[10%] text-[55px] md:text-[75px] filter drop-shadow-lg"
            animate={{ rotate: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
            🌹
        </motion.div>
    </motion.div>
);

// ✨ Firefly Component - Detailed Insect Version
const Firefly = ({ delay, style }: { delay: number; style: React.CSSProperties }) => (
    <motion.div
        className="absolute z-50 pointer-events-none"
        style={style}
        animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 40 - 20, 0],
            opacity: [0.4, 1, 0.4],
            scale: [0.8, 1.2, 0.8]
        }}
        transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: delay,
            ease: "easeInOut"
        }}
    >
        {/* Glowing Body */}
        <div className="relative group">
            {/* Glow Aura */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-yellow-300/60 rounded-full blur-md animate-pulse" />

            {/* Insect Body */}
            <div className="relative w-2 h-3 bg-yellow-100 rounded-full shadow-[0_0_8px_rgba(255,215,0,0.9)]">
                {/* Wings */}
                <motion.div
                    className="absolute -left-1.5 top-0 w-2.5 h-1.5 bg-white/70 rounded-full origin-right"
                    animate={{ rotate: [0, 25, 0] }}
                    transition={{ duration: 0.15, repeat: Infinity }}
                />
                <motion.div
                    className="absolute -right-1.5 top-0 w-2.5 h-1.5 bg-white/70 rounded-full origin-left"
                    animate={{ rotate: [0, -25, 0] }}
                    transition={{ duration: 0.15, repeat: Infinity }}
                />
            </div>
        </div>
    </motion.div>
);

export default function HeroHeartNebula() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 100 }}>
            <AnimatePresence mode="wait">
                {theme === 'day' ? (
                    <motion.div
                        key="day-decorations"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-full h-full absolute inset-0"
                    >
                        <TeddyBear />
                        <Flowers />
                    </motion.div>
                ) : (
                    <motion.div
                        key="night-decorations"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-full h-full absolute inset-0"
                    >
                        {/* Only Fireflies remain in Night Mode */}
                        {[...Array(20)].map((_, i) => (
                            <Firefly
                                key={`firefly-${i}`}
                                delay={Math.random() * 2}
                                style={{
                                    left: `${Math.random() * 95}%`,
                                    top: `${20 + Math.random() * 70}%`,
                                }}
                            />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
