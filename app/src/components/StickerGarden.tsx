'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from './ThemeProvider';

interface Sticker {
    id: number;
    emoji: string;
    x: number;
    y: number;
    rotation: number;
    scale: number;
}

const availableStickers = [
    { emoji: '🐱', name: 'Kitty' },
    { emoji: '🦁', name: 'Lion' },
    { emoji: '💖', name: 'Heart' },
    { emoji: '🌸', name: 'Flower' },
    { emoji: '🦋', name: 'Butterfly' },
    { emoji: '🐰', name: 'Bunny' },
    { emoji: '⭐', name: 'Star' },
    { emoji: '🌙', name: 'Moon' },
    { emoji: '🧁', name: 'Cupcake' },
    { emoji: '🍓', name: 'Strawberry' },
];

export default function StickerGarden() {
    const { theme } = useTheme();
    const [stickers, setStickers] = useState<Sticker[]>([]);
    const [draggingSticker, setDraggingSticker] = useState<string | null>(null);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Load from localStorage
        const saved = localStorage.getItem('stickerGarden');
        if (saved) {
            try {
                setStickers(JSON.parse(saved));
            } catch {
                setStickers([]);
            }
        }
    }, []);

    // Save to localStorage
    useEffect(() => {
        if (isClient && stickers.length > 0) {
            localStorage.setItem('stickerGarden', JSON.stringify(stickers));
        }
    }, [stickers, isClient]);

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (!draggingSticker) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        const newSticker: Sticker = {
            id: Date.now(),
            emoji: draggingSticker,
            x,
            y,
            rotation: (Math.random() - 0.5) * 30,
            scale: 0.8 + Math.random() * 0.4,
        };

        setStickers(prev => [...prev, newSticker]);
        setDraggingSticker(null);
    }, [draggingSticker]);

    const clearGarden = () => {
        setStickers([]);
        localStorage.removeItem('stickerGarden');
    };

    if (!isClient) return null;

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
                    Sticker Garden
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Drag and drop stickers to create your own garden! 🌸
                </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
                {/* Sticker tray */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-3 mb-6 p-4 rounded-2xl bg-white/60 backdrop-blur-sm"
                >
                    {availableStickers.map((sticker, index) => (
                        <motion.div
                            key={index}
                            draggable
                            onDragStart={() => setDraggingSticker(sticker.emoji)}
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            whileTap={{ scale: 0.9 }}
                            className="cursor-grab active:cursor-grabbing text-4xl p-2 rounded-xl bg-gradient-to-br from-pink-100 to-purple-100 shadow-lg hover:shadow-xl transition-shadow"
                            title={sticker.name}
                        >
                            {sticker.emoji}
                        </motion.div>
                    ))}
                </motion.div>

                {/* Garden canvas */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                    className="relative h-[50vh] rounded-3xl overflow-hidden"
                    style={{
                        background: 'linear-gradient(135deg, #FFF0F5 0%, #E6E6FA 50%, #E0FFF0 100%)',
                        boxShadow: '20px 20px 60px rgba(200, 180, 190, 0.3), -20px -20px 60px rgba(255, 255, 255, 0.8)',
                    }}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                >
                    {/* Grid pattern */}
                    <div
                        className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: 'radial-gradient(circle, #FFB6C1 1px, transparent 1px)',
                            backgroundSize: '30px 30px',
                        }}
                    />

                    {/* Placed stickers */}
                    {stickers.map((sticker) => (
                        <motion.div
                            key={sticker.id}
                            className="absolute text-5xl cursor-pointer"
                            style={{
                                left: `${sticker.x}%`,
                                top: `${sticker.y}%`,
                                transform: `translate(-50%, -50%) rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
                            }}
                            initial={{ scale: 0, rotate: 180 }}
                            animate={{ scale: sticker.scale, rotate: sticker.rotation }}
                            whileHover={{ scale: sticker.scale * 1.2 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                        >
                            {sticker.emoji}
                        </motion.div>
                    ))}

                    {/* Placeholder text */}
                    {stickers.length === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                            <div className="text-center">
                                <div className="text-6xl mb-4">🎨</div>
                                <p>Drag stickers here to plant your garden!</p>
                            </div>
                        </div>
                    )}
                </motion.div>

                {/* Controls */}
                <div className="flex justify-center gap-4 mt-6">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={clearGarden}
                        className="px-6 py-2 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 transition-colors"
                    >
                        🗑️ Clear Garden
                    </motion.button>
                    <div className={`px-6 py-2 rounded-full ${theme === 'night' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-600'}`}>
                        ✨ {stickers.length} stickers placed
                    </div>
                </div>

                <p className="text-center mt-4 text-sm text-gray-500">
                    Your garden is automatically saved! 🌱
                </p>
            </div>
        </section>
    );
}
