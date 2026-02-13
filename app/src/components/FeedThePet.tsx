'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Heart {
    id: number;
    x: number;
    y: number;
}

const treats = [
    { emoji: '💖', name: 'Heart', color: 'from-pink-200 to-pink-300' },
    { emoji: '⭐', name: 'Star', color: 'from-yellow-200 to-yellow-300' },
    { emoji: '🍬', name: 'Candy', color: 'from-purple-200 to-purple-300' },
    { emoji: '🍓', name: 'Strawberry', color: 'from-red-200 to-red-300' },
];

export default function FeedThePet() {
    const [happiness, setHappiness] = useState(50);
    const [hearts, setHearts] = useState<Heart[]>([]);
    const [draggingTreat, setDraggingTreat] = useState<string | null>(null);
    const [isGlowing, setIsGlowing] = useState(false);
    const [petMood, setPetMood] = useState<'normal' | 'happy' | 'excited'>('normal');

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (!draggingTreat) return;

        // Increase happiness
        setHappiness(prev => Math.min(100, prev + 15));

        // Show glowing effect
        setIsGlowing(true);
        setPetMood('excited');

        // Generate floating hearts
        const newHearts = Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i,
            x: 50 + (Math.random() - 0.5) * 40,
            y: 30,
        }));
        setHearts(prev => [...prev, ...newHearts]);

        // Reset after animation
        setTimeout(() => {
            setIsGlowing(false);
            setPetMood(happiness > 80 ? 'happy' : 'normal');
        }, 1500);

        // Clean up hearts
        setTimeout(() => {
            setHearts(prev => prev.filter(h => !newHearts.some(nh => nh.id === h.id)));
        }, 2000);

        setDraggingTreat(null);
    };

    const getPetEmoji = () => {
        if (petMood === 'excited') return '😻';
        if (happiness > 80) return '😸';
        if (happiness > 50) return '🐱';
        return '😿';
    };

    return (
        <section className="relative py-20 px-4" data-no-lantern="true">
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
                    Feed the Pet
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Drag treats to make our pet happy! 🐱
                </p>
            </motion.div>

            <div className="max-w-2xl mx-auto">
                {/* Happiness meter */}
                <div className="mb-8">
                    <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-600">Happiness</span>
                        <span className="text-sm font-bold text-pink-500">{happiness}%</span>
                    </div>
                    <div className="h-4 rounded-full bg-gray-200 overflow-hidden">
                        <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-pink-400 to-pink-600"
                            initial={{ width: 0 }}
                            animate={{ width: `${happiness}%` }}
                            transition={{ type: 'spring', stiffness: 100 }}
                        />
                    </div>
                </div>

                {/* Pet area */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="relative h-64 rounded-3xl flex items-center justify-center overflow-hidden"
                    style={{
                        background: 'linear-gradient(135deg, #FFE4EC 0%, #E8D4F0 100%)',
                        boxShadow: isGlowing
                            ? '0 0 60px rgba(255, 105, 180, 0.5), 0 0 100px rgba(255, 182, 193, 0.3)'
                            : '20px 20px 60px rgba(200, 180, 190, 0.3)',
                        transition: 'box-shadow 0.3s ease',
                    }}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                >
                    {/* Pet */}
                    <motion.div
                        animate={{
                            scale: petMood === 'excited' ? [1, 1.2, 1] : 1,
                            rotate: petMood === 'excited' ? [0, -10, 10, 0] : 0,
                        }}
                        transition={{ duration: 0.5 }}
                        className="text-9xl"
                    >
                        {getPetEmoji()}
                    </motion.div>

                    {/* Glowing cheeks */}
                    {isGlowing && (
                        <>
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 0.6, scale: 1 }}
                                className="absolute left-1/3 top-1/2 w-8 h-6 rounded-full bg-pink-400 blur-sm"
                            />
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 0.6, scale: 1 }}
                                className="absolute right-1/3 top-1/2 w-8 h-6 rounded-full bg-pink-400 blur-sm"
                            />
                        </>
                    )}

                    {/* Floating hearts */}
                    <AnimatePresence>
                        {hearts.map(heart => (
                            <motion.div
                                key={heart.id}
                                className="absolute text-3xl pointer-events-none"
                                initial={{ x: `${heart.x}%`, y: `${heart.y}%`, opacity: 1 }}
                                animate={{ y: '-50%', opacity: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1.5, ease: 'easeOut' }}
                                style={{ left: 0, top: 0 }}
                            >
                                💕
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Drop zone hint */}
                    <div className="absolute bottom-4 text-sm text-gray-500">
                        Drop treats here! 🎯
                    </div>
                </motion.div>

                {/* Treat tray */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-8 flex justify-center gap-4"
                >
                    {treats.map((treat, index) => (
                        <motion.div
                            key={index}
                            draggable
                            onDragStart={() => setDraggingTreat(treat.emoji)}
                            onClick={(e) => e.stopPropagation()}
                            whileHover={{ scale: 1.2, y: -10 }}
                            whileTap={{ scale: 0.9 }}
                            className={`cursor-grab active:cursor-grabbing text-4xl p-4 rounded-2xl bg-gradient-to-br ${treat.color} shadow-lg`}
                            title={treat.name}
                        >
                            {treat.emoji}
                        </motion.div>
                    ))}
                </motion.div>

                <p className="text-center mt-6 text-gray-500">
                    Drag treats to the pet to make them happy! 💕
                </p>
            </div>
        </section>
    );
}
