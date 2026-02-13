'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeProvider';

interface GiftBoxRevealProps {
    letterContent?: string;
}

export default function GiftBoxReveal({
    letterContent = `My Dearest Princess Divya Sree,

Every day with you is a gift I cherish beyond words. 

You are my sunshine on cloudy days, my comfort in times of worry, and my greatest adventure. Your love has transformed my life in ways I never imagined possible.

Thank you for being exactly who you are. Thank you for choosing to walk this path with me. Thank you for every laugh, every hug, and every moment we share.

As we continue our journey together, I promise to love you more with each passing day, to support your dreams, and to be your biggest cheerleader in everything you do.

Happy Valentine's Day, my love. Here's to us, today and always.

Forever Yours,
With infinite love 💕`
}: GiftBoxRevealProps) {
    const { triggerLanterns, theme } = useTheme();
    const [isUnwrapped, setIsUnwrapped] = useState(false);
    const [ribbonUntied, setRibbonUntied] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    const handleRibbonClick = () => {
        setRibbonUntied(true);
        triggerLanterns(20); // Spawn 20 lanterns from bottom

        setTimeout(() => {
            setIsUnwrapped(true);
            setShowConfetti(true);

            // Stop confetti after animation
            setTimeout(() => setShowConfetti(false), 4000);
        }, 800);
    };

    return (
        <section
            className="relative py-20 px-4 min-h-screen flex flex-col items-center justify-center transition-all duration-1000"
            data-no-lantern="true"
            style={{
                background: isUnwrapped
                    ? 'linear-gradient(135deg, #FFD89B 0%, #FFB88C 50%, #DE6262 100%)'
                    : theme === 'night'
                        ? 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)'
                        : 'linear-gradient(135deg, #FFF0F5 0%, #E6E6FA 100%)',
            }}
        >
            <AnimatePresence mode="wait">
                {!isUnwrapped ? (
                    <motion.div
                        key="gift-box"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.5, y: -100 }}
                        transition={{ duration: 0.5 }}
                        className="text-center"
                    >
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-bold text-gradient mb-8"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            A Special Gift
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-xl text-gray-600 dark:text-gray-300 mb-12"
                        >
                            Click the ribbon to unwrap your surprise 🎀
                        </motion.p>

                        {/* Gift Box */}
                        <motion.div
                            className="relative inline-block"
                            animate={{
                                y: [0, -10, 0],
                                rotate: ribbonUntied ? [0, -5, 5, 0] : 0
                            }}
                            transition={{
                                y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                                rotate: { duration: 0.5 }
                            }}
                        >
                            {/* Box body */}
                            <div
                                className="w-64 h-64 rounded-3xl relative"
                                style={{
                                    background: 'linear-gradient(135deg, #FF69B4 0%, #FF1493 100%)',
                                    boxShadow: '20px 20px 60px rgba(255, 105, 180, 0.4), -10px -10px 40px rgba(255, 255, 255, 0.5)',
                                }}
                            >
                                {/* Box lid */}
                                <motion.div
                                    className="absolute -top-8 left-1/2 -translate-x-1/2 w-72 h-16 rounded-2xl"
                                    style={{
                                        background: 'linear-gradient(135deg, #FF69B4 0%, #FF1493 100%)',
                                        boxShadow: '0 -10px 30px rgba(255, 105, 180, 0.3)',
                                    }}
                                    animate={{
                                        rotateX: ribbonUntied ? -45 : 0,
                                        y: ribbonUntied ? -30 : 0,
                                    }}
                                    transition={{ duration: 0.5 }}
                                />

                                {/* Vertical ribbon */}
                                <motion.div
                                    className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-full rounded-lg"
                                    style={{ background: 'linear-gradient(180deg, #FFD700 0%, #FFA500 100%)' }}
                                    animate={{ opacity: ribbonUntied ? 0 : 1 }}
                                />

                                {/* Horizontal ribbon */}
                                <motion.div
                                    className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-8 rounded-lg"
                                    style={{ background: 'linear-gradient(90deg, #FFD700 0%, #FFA500 100%)' }}
                                    animate={{ opacity: ribbonUntied ? 0 : 1 }}
                                />

                                {/* Ribbon bow - clickable */}
                                <motion.div
                                    className="absolute -top-12 left-1/2 -translate-x-1/2 cursor-pointer z-10"
                                    onClick={handleRibbonClick}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    animate={{
                                        scale: ribbonUntied ? 0 : [1, 1.05, 1],
                                        rotate: ribbonUntied ? 360 : 0,
                                    }}
                                    transition={{
                                        scale: { duration: 1.5, repeat: Infinity },
                                    }}
                                >
                                    <div className="text-6xl">🎀</div>
                                    {!ribbonUntied && (
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 1, repeat: Infinity }}
                                            className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm text-pink-500 font-bold"
                                        >
                                            Click me! ✨
                                        </motion.div>
                                    )}
                                </motion.div>

                                {/* Decorative dots */}
                                <div className="absolute inset-4 opacity-20">
                                    {[...Array(9)].map((_, i) => (
                                        <div
                                            key={i}
                                            className="absolute w-3 h-3 rounded-full bg-white"
                                            style={{
                                                left: `${(i % 3) * 40 + 10}%`,
                                                top: `${Math.floor(i / 3) * 40 + 10}%`,
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="letter"
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, type: 'spring' }}
                        className="max-w-2xl mx-auto text-center"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3, type: 'spring' }}
                            className="text-8xl mb-8"
                        >
                            💝
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="marshmallow-card bg-white/90 text-left"
                            style={{ background: 'rgba(255, 255, 255, 0.95)', color: '#000000' }}
                        >
                            <div
                                className="text-lg leading-relaxed text-black whitespace-pre-line font-medium"
                                style={{ fontFamily: "'Quicksand', sans-serif" }}
                            >
                                {letterContent}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="mt-8"
                        >
                            <div className="text-6xl mb-4">💕</div>
                            <p className="text-2xl font-bold text-white drop-shadow-lg">
                                Happy Valentine&apos;s Day, Divya Sree!
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Confetti */}
            {showConfetti && (
                <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
                    {[...Array(50)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute text-2xl"
                            initial={{
                                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                                y: -50,
                                rotate: 0,
                            }}
                            animate={{
                                y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 100,
                                rotate: Math.random() * 360,
                            }}
                            transition={{
                                duration: 3 + Math.random() * 2,
                                delay: Math.random() * 0.5,
                                ease: 'linear',
                            }}
                        >
                            {['💕', '✨', '🎀', '💖', '⭐', '🌸'][Math.floor(Math.random() * 6)]}
                        </motion.div>
                    ))}
                </div>
            )}
        </section>
    );
}
