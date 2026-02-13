'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { DuduBubuHug, DuduBubuLove, DuduBubuKiss } from './DuduBubuSticker';

interface MemoryItem {
    id: number;
    image: string;
    caption: string;
    date: string;
}

// Sample memories
const sampleMemories: MemoryItem[] = [
    {
        id: 1,
        image: '/memories/memory1.jpeg',
        caption: 'The beginning of us 💕',
        date: 'Day 1',
    },
    {
        id: 2,
        image: '/memories/memory2.jpeg',
        caption: 'Adventures together 🦋',
        date: 'Beautiful moments',
    },
    {
        id: 3,
        image: '/memories/memory3.jpeg',
        caption: 'Smiles that melt my heart 😊',
        date: 'Pure joy',
    },
    {
        id: 4,
        image: '/memories/2.jpg',
        caption: 'Every moment counts ✨',
        date: 'Cherished',
    },
    {
        id: 5,
        image: '/memories/3.webp',
        caption: 'Just you and me 💖',
        date: 'Forever',
    },
    {
        id: 6,
        image: '/memories/4.webp',
        caption: 'My favorite view 🌸',
        date: 'Love',
    },
    {
        id: 7,
        image: '/memories/dudububu.webp',
        caption: 'Our cute moments 🐻🐰',
        date: 'Fun times',
    },
];

function PolaroidCard({ memory, index }: { memory: MemoryItem; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ['start end', 'center center'],
    });

    const rotate = useTransform(scrollYProgress, [0, 1], [-15 + index * 5, 0]);
    const x = useTransform(
        scrollYProgress,
        [0, 1],
        [index % 2 === 0 ? -200 : 200, 0]
    );
    const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);
    const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

    return (
        <motion.div
            ref={cardRef}
            style={{ rotate, x, opacity, scale }}
            className="polaroid mx-auto my-8 max-w-sm"
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            <div className="relative w-full aspect-square bg-gradient-to-br from-pink-100 to-lavender-100 rounded-sm overflow-hidden">
                <img src={memory.image} alt={memory.caption} className="w-full h-full object-cover" />
            </div>
            <div className="mt-4 text-center">
                <p
                    className="text-lg text-gray-700"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    {memory.caption}
                </p>
                <p className="text-sm text-gray-500 mt-1">{memory.date}</p>
            </div>
        </motion.div>
    );
}

// Replaced complex sticky scroll with a clean vertical timeline
function StoryTimeline() {
    const storyItems = [
        { text: 'Our Story...', sticker: null },
        { text: 'Began with a smile 💫', sticker: null },
        { text: 'Grew with every moment 🌸', sticker: null },
        { text: 'Blossomed into love 💖', sticker: <DuduBubuLove className="w-48 h-48 mx-auto mt-4 drop-shadow-lg" /> },
        { text: 'And continues forever 💕', sticker: <DuduBubuHug className="w-48 h-48 mx-auto mt-4 drop-shadow-lg" /> },
    ];

    return (
        <div className="py-20 max-w-4xl mx-auto flex flex-col items-center gap-16 md:gap-24 relative">
            {/* Connecting Line (Optional) */}
            <div
                className="absolute top-10 bottom-10 w-0.5 bg-gradient-to-b from-transparent via-pink-300 to-transparent left-1/2 -translate-x-1/2 hidden md:block"
                style={{ zIndex: 0 }}
            />

            {storyItems.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className="relative z-10 text-center bg-white/40 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-white/50 w-full max-w-lg mx-4"
                >
                    <h3
                        className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500"
                        style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.3 }}
                    >
                        {item.text}
                    </h3>

                    {item.sticker && (
                        <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
                        >
                            {item.sticker}
                        </motion.div>
                    )}
                </motion.div>
            ))}
        </div>
    );
}

export default function MemoryScroll() {
    return (
        <section className="relative py-10 px-4 md:px-8 overflow-hidden">
            {/* Title */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-10"
            >
                <h2
                    className="text-5xl md:text-7xl font-bold text-gradient mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    Our Memories
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    A collection of moments that made us who we are 💕
                </p>
            </motion.div>

            {/* Story Timeline - Clear, visible, and separated */}
            <StoryTimeline />

            {/* Scroll Hint to Photos */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.6 }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-center py-10"
            >
                <span className="text-gray-400 text-sm">Our Photo Album ↓</span>
            </motion.div>

            {/* Polaroid memories grid */}
            <div className="max-w-6xl mx-auto mb-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {sampleMemories.map((memory, index) => (
                        <PolaroidCard key={memory.id} memory={memory} index={index} />
                    ))}
                </div>
            </div>

            {/* Bottom Footer Section */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center justify-center py-10 mt-10 bg-white/30 backdrop-blur-sm rounded-3xl mx-auto max-w-2xl shadow-sm"
            >
                <DuduBubuKiss className="w-40 h-40 mb-4" />
                <h3
                    className="text-2xl md:text-3xl font-bold text-purple-600 mb-2 text-center"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    More Adventures Below!
                </h3>
                <p className="text-gray-500 font-medium animate-bounce mt-2">
                    Scroll down to play 👇
                </p>
            </motion.div>

            {/* Decorative elements */}
            <div className="absolute top-20 left-10 text-6xl opacity-20 float pointer-events-none">
                🌸
            </div>
            <div
                className="absolute top-40 right-20 text-5xl opacity-20 float pointer-events-none"
                style={{ animationDelay: '1s' }}
            >
                💖
            </div>
            <div
                className="absolute bottom-40 left-1/4 text-4xl opacity-20 float pointer-events-none"
                style={{ animationDelay: '2s' }}
            >
                ✨
            </div>
        </section>
    );
}
