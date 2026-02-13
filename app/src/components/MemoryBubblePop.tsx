'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Bubble {
    id: number;
    x: number;
    y: number;
    size: number;
    speed: number;
    emoji: string;
    popped: boolean;
}

const memoryEmojis = ['📸', '💝', '🌸', '✨', '💕', '🦋', '🌙', '⭐'];

export default function MemoryBubblePop() {
    const [bubbles, setBubbles] = useState<Bubble[]>([]);
    const [score, setScore] = useState(0);
    const [poppedEffects, setPoppedEffects] = useState<{ id: number; x: number; y: number }[]>([]);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    // Generate initial bubbles
    useEffect(() => {
        if (!isClient) return;

        const generateBubble = (): Bubble => ({
            id: Date.now() + Math.random(),
            x: Math.random() * 80 + 10,
            y: 110,
            size: Math.random() * 40 + 60,
            speed: Math.random() * 2 + 1,
            emoji: memoryEmojis[Math.floor(Math.random() * memoryEmojis.length)],
            popped: false,
        });

        // Initial bubbles
        setBubbles(Array.from({ length: 8 }, generateBubble));

        // Keep generating bubbles
        const interval = setInterval(() => {
            setBubbles(prev => {
                const activeBubbles = prev.filter(b => !b.popped && b.y > -20);
                if (activeBubbles.length < 10) {
                    return [...prev, generateBubble()];
                }
                return prev;
            });
        }, 2000);

        return () => clearInterval(interval);
    }, [isClient]);

    // Animate bubbles floating up
    useEffect(() => {
        if (!isClient) return;

        let animationFrameId: number;

        const animate = () => {
            setBubbles(prev =>
                prev
                    .map(bubble => ({
                        ...bubble,
                        y: bubble.popped ? bubble.y : bubble.y - bubble.speed * 0.05, // Adjusted speed for 60fps
                        x: bubble.x + Math.sin(Date.now() / 1000 + bubble.id) * 0.3,
                    }))
                    .filter(b => b.y > -20 || b.popped)
            );
            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrameId);
    }, [isClient]);

    const popBubble = useCallback((bubble: Bubble) => {
        // Add pop effect
        setPoppedEffects(prev => [...prev, { id: bubble.id, x: bubble.x, y: bubble.y }]);

        // Remove effect after animation
        setTimeout(() => {
            setPoppedEffects(prev => prev.filter(e => e.id !== bubble.id));
        }, 1000);

        // Mark bubble as popped
        setBubbles(prev => prev.filter(b => b.id !== bubble.id));
        setScore(prev => prev + 10);
    }, []);

    if (!isClient) return null;

    return (
        <section className="relative py-20 px-4 min-h-[80vh] overflow-hidden" data-no-lantern="true">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-8"
            >
                <h2
                    className="text-5xl md:text-7xl font-bold text-gradient mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    Memory Bubbles
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-4">
                    Pop the bubbles to collect our memories! 🫧
                </p>
                <div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-pink-200 to-purple-200 text-pink-600 font-bold text-xl">
                    Score: {score} 💕
                </div>
            </motion.div>

            {/* Bubble container */}
            <div className="relative h-[50vh] max-w-4xl mx-auto rounded-3xl bg-gradient-to-b from-blue-50/50 to-pink-50/50 overflow-hidden">
                {bubbles.map(bubble => (
                    <motion.div
                        key={bubble.id}
                        className="absolute cursor-pointer"
                        style={{
                            left: `${bubble.x}%`,
                            top: `${bubble.y}%`,
                            width: bubble.size,
                            height: bubble.size,
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.8 }}
                        onClick={(e) => {
                            e.stopPropagation();
                            popBubble(bubble);
                        }}
                    >
                        <div
                            className="w-full h-full rounded-full flex items-center justify-center text-3xl"
                            style={{
                                background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), rgba(255,182,193,0.4))',
                                boxShadow: '0 8px 32px rgba(255, 182, 193, 0.3), inset 0 -5px 20px rgba(255,255,255,0.5)',
                                border: '1px solid rgba(255,255,255,0.5)',
                            }}
                        >
                            {bubble.emoji}
                        </div>
                    </motion.div>
                ))}

                {/* Pop effects */}
                <AnimatePresence>
                    {poppedEffects.map(effect => (
                        <motion.div
                            key={effect.id}
                            className="absolute pointer-events-none"
                            style={{ left: `${effect.x}%`, top: `${effect.y}%` }}
                            initial={{ scale: 1, opacity: 1 }}
                            animate={{ scale: 2, opacity: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="text-4xl">✨💖✨</div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Instructions */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-center mt-6 text-gray-500"
            >
                Click on bubbles to pop them! New ones will keep floating up 🫧
            </motion.p>
        </section>
    );
}
