'use client';

import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { Suspense, memo, useState, useEffect } from 'react';
import LoadingScreen from '@/components/LoadingScreen';

// Loading placeholder for lazy loaded sections
const SectionLoader = () => (
    <div className="min-h-[50vh] flex items-center justify-center">
        <div className="text-4xl animate-pulse">💖</div>
    </div>
);

// Lazy load heavy components
const MemoryScroll = dynamic(() => import('@/components/MemoryScroll'), {
    loading: () => <SectionLoader />,
    ssr: false,
});

const ScratchReveal = dynamic(() => import('@/components/ScratchReveal'), {
    loading: () => <SectionLoader />,
    ssr: false,
});

const HeartSyncWish = dynamic(() => import('@/components/HeartSyncWish'), {
    loading: () => <SectionLoader />,
    ssr: false,
});

const CountdownTimer = dynamic(() => import('@/components/CountdownTimer'), {
    loading: () => <SectionLoader />,
    ssr: false,
});

const InteractiveLoveMap = dynamic(() => import('@/components/InteractiveLoveMap'), {
    loading: () => <SectionLoader />,
    ssr: false,
});

const LoveCapsules = dynamic(() => import('@/components/LoveCapsules'), {
    loading: () => <SectionLoader />,
    ssr: false,
});

const MemoryBubblePop = dynamic(() => import('@/components/MemoryBubblePop'), {
    loading: () => <SectionLoader />,
    ssr: false,
});

const StickerGarden = dynamic(() => import('@/components/StickerGarden'), {
    loading: () => <SectionLoader />,
    ssr: false,
});

const FeedThePet = dynamic(() => import('@/components/FeedThePet'), {
    loading: () => <SectionLoader />,
    ssr: false,
});

const GiftBoxReveal = dynamic(() => import('@/components/GiftBoxReveal'), {
    loading: () => <SectionLoader />,
    ssr: false,
});

const HeroHeartNebula = dynamic(() => import('@/components/HeroHeartNebula'), {
    ssr: false,
});

const MouseTrail = dynamic(() => import('@/components/MouseTrail'), {
    ssr: false,
});

const MusicPlayer = dynamic(() => import('@/components/MusicPlayer'), {
    ssr: false,
});

// Memoized Hero Section
const HeroSection = memo(function HeroSection() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
            {/* Hero Background Elements - Decoration */}
            <div className="absolute inset-0 z-0">
                <Suspense fallback={null}>
                    <HeroHeartNebula />
                </Suspense>
            </div>

            {/* Content (z-10 to be above decorations) */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-center z-10 relative"
                style={{ willChange: 'transform, opacity' }}
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
                    className="text-8xl mb-6 relative hover:scale-110 transition-transform cursor-pointer"
                >
                    💕
                </motion.div>

                <h1
                    className="text-5xl md:text-8xl font-bold mb-6 text-gradient drop-shadow-sm"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    For You, Divya Sree
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto mb-8 font-medium"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                    A journey through our love, crafted with all my heart ✨
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                            document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="marshmallow-btn text-lg shadow-lg hover:shadow-xl"
                    >
                        Begin Our Story 💖
                    </motion.button>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ willChange: 'transform' }}
            >
                <div className="text-gray-400 text-sm flex flex-col items-center gap-2 font-medium">
                    <span>Scroll to explore</span>
                    <span className="text-2xl">↓</span>
                </div>
            </motion.div>

            {/* Floating decorations - reduced for performance */}
            <motion.div
                className="absolute top-20 left-10 text-4xl opacity-50 z-0 pointer-events-none"
                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
            >
                🌸
            </motion.div>
            <motion.div
                className="absolute top-40 right-20 text-3xl opacity-50 z-0 pointer-events-none"
                animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            >
                ✨
            </motion.div>
        </section>
    );
});

export default function Home() {
    const [isLoading, setIsLoading] = useState(true);

    // Simulate initial loading time to ensure smooth mounting
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500); // reduced slightly for better UX
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            {/* Full Screen Loader */}
            <AnimatePresence>
                {isLoading && (
                    <LoadingScreen onFinished={() => setIsLoading(false)} />
                )}
            </AnimatePresence>

            {/* Main Content - Pre-mounted but hidden during loading */}
            <main
                className={`relative min-h-screen overflow-x-hidden transition-opacity duration-1000 ${isLoading ? 'opacity-0 pointer-events-none' : 'opacity-100'
                    }`}
            >
                {/* Mouse Trail Effect */}
                <Suspense fallback={null}>
                    <MouseTrail />
                </Suspense>

                {/* Music Player - Floating Button */}
                <Suspense fallback={null}>
                    <MusicPlayer />
                </Suspense>

                {/* Hero Section (Contains HeroHeartNebula decorations) */}
                <HeroSection />

                {/* Countdown Timer Section */}
                <div id="countdown">
                    <Suspense fallback={<SectionLoader />}>
                        <CountdownTimer startDate={new Date('2024-02-14')} />
                    </Suspense>
                </div>

                {/* Memory Scrollytelling */}
                <Suspense fallback={<SectionLoader />}>
                    <MemoryScroll />
                </Suspense>

                {/* Memory Bubble Pop Game */}
                <Suspense fallback={<SectionLoader />}>
                    <MemoryBubblePop />
                </Suspense>

                {/* Interactive Love Map */}
                <Suspense fallback={<SectionLoader />}>
                    <InteractiveLoveMap />
                </Suspense>

                {/* Feed the Pet Mini-Game */}
                <Suspense fallback={<SectionLoader />}>
                    <FeedThePet />
                </Suspense>

                {/* Sticker Garden */}
                <Suspense fallback={<SectionLoader />}>
                    <LoveCapsules />

                    <StickerGarden />
                </Suspense>

                {/* Heart-Sync Wishes */}
                <Suspense fallback={<SectionLoader />}>
                    <HeartSyncWish />
                </Suspense>

                {/* Scratch to Reveal */}
                <Suspense fallback={<SectionLoader />}>
                    <ScratchReveal
                        revealContent={`My Dearest Divya Sree,

Every moment with you is a treasure I hold close to my heart. Your smile is my sunrise, your laugh is my favorite melody, and your love is my greatest blessing.

You make every ordinary day feel extraordinary. Thank you for being you, for loving me, and for making my life complete.

I love you more than words could ever express.

Forever Yours,
With all my love 💕`}
                    />
                </Suspense>

                {/* Gift Box Finale */}
                <Suspense fallback={<SectionLoader />}>
                    <GiftBoxReveal />
                </Suspense>

                {/* Footer */}
                <footer className="py-8 text-center text-gray-500 bg-gradient-to-t from-pink-50 to-transparent">
                    <p>Made with 💖 for Divya Sree</p>
                    <p className="text-sm mt-2">2026 · Forever & Always</p>
                </footer>
            </main>
        </>
    );
}
