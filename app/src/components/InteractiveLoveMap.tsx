'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function InteractiveLoveMap() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

    const loveStickers = [
        { emoji: '🐰', label: 'Bunny hugs', x: '10%', y: '20%', delay: 0 },
        { emoji: '🦋', label: 'Butterfly kisses', x: '80%', y: '15%', delay: 0.1 },
        { emoji: '🌸', label: 'Cherry blossoms', x: '25%', y: '60%', delay: 0.2 },
        { emoji: '🐱', label: 'Kitty cuddles', x: '70%', y: '50%', delay: 0.3 },
        { emoji: '🌙', label: 'Moonlit dreams', x: '50%', y: '30%', delay: 0.4 },
        { emoji: '🦊', label: 'Foxy love', x: '15%', y: '75%', delay: 0.5 },
        { emoji: '⭐', label: 'Starry nights', x: '85%', y: '70%', delay: 0.6 },
        { emoji: '🍓', label: 'Sweet moments', x: '40%', y: '80%', delay: 0.7 },
    ];

    return (
        <section ref={containerRef} className="relative py-20 px-4 min-h-screen overflow-hidden">
            {/* Liquid metal background effect */}
            <div className="absolute inset-0 -z-10">
                <motion.div
                    style={{ y }}
                    className="absolute inset-0"
                >
                    <div
                        className="w-full h-full"
                        style={{
                            background: `
                radial-gradient(ellipse at 20% 30%, rgba(255, 182, 193, 0.4) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 20%, rgba(230, 230, 250, 0.4) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 60%, rgba(255, 192, 203, 0.3) 0%, transparent 50%),
                radial-gradient(ellipse at 30% 80%, rgba(221, 160, 221, 0.3) 0%, transparent 50%),
                linear-gradient(135deg, rgba(255, 240, 245, 0.9) 0%, rgba(230, 230, 250, 0.9) 100%)
              `,
                        }}
                    />
                </motion.div>
            </div>

            <motion.div
                style={{ opacity }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2
                    className="text-5xl md:text-7xl font-bold text-gradient mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    Our Love Universe
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Tap on our little friends to spread the love 💕
                </p>
            </motion.div>

            {/* Floating stickers */}
            <div className="relative h-[60vh] max-w-5xl mx-auto">
                {loveStickers.map((sticker, index) => (
                    <motion.div
                        key={index}
                        className="absolute cursor-pointer"
                        style={{ left: sticker.x, top: sticker.y }}
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{
                            type: 'spring',
                            stiffness: 200,
                            delay: sticker.delay,
                        }}
                        viewport={{ once: true }}
                        whileHover={{
                            scale: 1.3,
                            rotate: [0, -10, 10, -10, 0],
                            transition: { duration: 0.5 },
                        }}
                        whileTap={{
                            scale: 0.8,
                            rotate: 360,
                            transition: { duration: 0.3 },
                        }}
                    >
                        <motion.div
                            className="marshmallow-card p-4 text-center"
                            animate={{
                                y: [0, -10, 0],
                            }}
                            transition={{
                                duration: 3 + index * 0.5,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            <div className="text-5xl mb-2">{sticker.emoji}</div>
                            <div className="text-sm text-gray-600 whitespace-nowrap">
                                {sticker.label}
                            </div>
                        </motion.div>
                    </motion.div>
                ))}

                {/* Center heart */}
                <motion.div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    animate={{
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                >
                    <div className="marshmallow-card p-8 text-center">
                        <div className="text-8xl mb-4">💕</div>
                        <div
                            className="text-2xl font-bold text-gradient"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            Us
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Connecting lines (decorative) */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
                style={{ zIndex: -1 }}
            >
                <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF007F" />
                        <stop offset="100%" stopColor="#E6E6FA" />
                    </linearGradient>
                </defs>
                {loveStickers.map((_, index) => (
                    <motion.line
                        key={index}
                        x1="50%"
                        y1="50%"
                        x2={`${10 + index * 10}%`}
                        y2={`${20 + index * 10}%`}
                        stroke="url(#lineGradient)"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    />
                ))}
            </svg>
        </section>
    );
}
