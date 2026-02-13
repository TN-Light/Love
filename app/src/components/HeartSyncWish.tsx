'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WishParticle {
    id: number;
    char: string;
    x: number;
    y: number;
}

export default function HeartSyncWish() {
    const [wish, setWish] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [particles, setParticles] = useState<WishParticle[]>([]);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!wish.trim()) return;

        // Create particles from each character
        const newParticles: WishParticle[] = wish.split('').map((char, index) => ({
            id: Date.now() + index,
            char,
            x: (index % 20) * 20 - 200 + Math.random() * 40,
            y: Math.floor(index / 20) * 30 + Math.random() * 20,
        }));

        setParticles(newParticles);
        setIsSubmitted(true);

        // Clear particles after animation
        setTimeout(() => {
            setParticles([]);
            setWish('');
            setIsSubmitted(false);
        }, 4000);
    };

    const suggestedWishes = [
        'To travel the world together ✈️',
        'To always make you smile 😊',
        'To build our dream home 🏠',
        'For infinite adventures together 🌟',
        'To grow old together 💕',
    ];

    return (
        <section className="relative py-20 px-4 overflow-hidden" data-no-lantern="true">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <h2
                    className="text-5xl md:text-7xl font-bold text-gradient mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    Heart-Sync Wishes
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Write your wish and watch it fly to the stars ✨
                </p>
            </motion.div>

            <div className="max-w-2xl mx-auto">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="marshmallow-card"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="relative">
                            <label
                                htmlFor="wish"
                                className="block text-lg font-semibold text-gray-700 mb-2"
                                style={{ fontFamily: "'Playfair Display', serif" }}
                            >
                                💫 What&apos;s your wish for us?
                            </label>
                            <textarea
                                ref={inputRef}
                                id="wish"
                                value={wish}
                                onChange={(e) => setWish(e.target.value)}
                                placeholder="Type your heartfelt wish here..."
                                className="w-full p-4 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none resize-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                style={{ fontFamily: "'Quicksand', sans-serif" }}
                                rows={4}
                                maxLength={200}
                                disabled={isSubmitted}
                            />
                            <div className="absolute bottom-3 right-3 text-sm text-gray-400">
                                {wish.length}/200
                            </div>
                        </div>

                        {/* Suggested wishes */}
                        <div className="space-y-2">
                            <p className="text-sm text-gray-500">✨ Or try one of these:</p>
                            <div className="flex flex-wrap gap-2">
                                {suggestedWishes.map((suggestion, index) => (
                                    <motion.button
                                        key={index}
                                        type="button"
                                        onClick={() => setWish(suggestion)}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-3 py-1 text-sm rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 transition-colors"
                                        disabled={isSubmitted}
                                    >
                                        {suggestion}
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        <motion.button
                            type="submit"
                            disabled={!wish.trim() || isSubmitted}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="marshmallow-btn w-full disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitted ? '✨ Wish Granted! ✨' : '💕 Send Wish to the Heart 💕'}
                        </motion.button>
                    </form>
                </motion.div>

                {/* Flying particles */}
                <AnimatePresence>
                    {particles.map((particle) => (
                        <motion.div
                            key={particle.id}
                            initial={{
                                opacity: 1,
                                x: particle.x + (typeof window !== 'undefined' ? window.innerWidth : 1000) / 2 - 200,
                                y: particle.y + 400,
                                scale: 1,
                            }}
                            animate={{
                                opacity: 0,
                                x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
                                y: -100,
                                scale: 0.5,
                            }}
                            exit={{ opacity: 0 }}
                            transition={{
                                duration: 2 + Math.random(),
                                ease: 'easeOut',
                            }}
                            className="fixed text-2xl text-pink-500 pointer-events-none z-50"
                            style={{ fontFamily: "'Quicksand', sans-serif" }}
                        >
                            {particle.char === ' ' ? '✨' : particle.char}
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Success message */}
                <AnimatePresence>
                    {isSubmitted && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-center mt-8"
                        >
                            <div className="text-6xl mb-4">💝</div>
                            <p className="text-xl text-pink-600 font-semibold">
                                Your wish is now part of our heart! ✨
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Decorative floating hearts */}
            <div className="absolute -z-10 inset-0 overflow-hidden pointer-events-none">
                {[
                    { x: '10%', y: '15%', delay: 0 },
                    { x: '85%', y: '25%', delay: 0.5 },
                    { x: '25%', y: '45%', delay: 1 },
                    { x: '70%', y: '55%', delay: 1.5 },
                    { x: '15%', y: '75%', delay: 2 },
                    { x: '90%', y: '65%', delay: 2.5 },
                    { x: '45%', y: '85%', delay: 3 },
                    { x: '55%', y: '20%', delay: 3.5 },
                    { x: '35%', y: '35%', delay: 4 },
                    { x: '75%', y: '80%', delay: 4.5 },
                ].map((pos, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-4xl opacity-10"
                        style={{ left: pos.x, top: pos.y }}
                        animate={{
                            y: [0, -20, 0, 20, 0],
                            rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                            duration: 4 + i * 0.2,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            delay: pos.delay,
                        }}
                    >
                        💕
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
